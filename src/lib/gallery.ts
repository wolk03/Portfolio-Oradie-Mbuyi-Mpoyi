import { supabase } from './supabase';

export type Category = 'projet' | 'activite' | 'evenement';
export type MediaType = 'image' | 'video' | 'youtube';

export const categoryLabels: Record<Category, string> = {
  projet: 'Projets',
  activite: 'Activités',
  evenement: 'Événements',
};

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  category: Category;
  media_type: MediaType;
  media_path: string | null;
  media_url: string | null;
  width: number | null;
  height: number | null;
  taken_on: string | null;
  published: boolean;
  created_at: string;
}

const BUCKET = 'gallery';

export function fileUrl(path: string) {
  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

export function youtubeId(url: string): string | null {
  const match = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return match ? match[1] : null;
}

// URL affichable de la miniature (image elle-même, vidéo, ou vignette YouTube)
export function previewUrl(item: GalleryItem): string {
  if (item.media_type === 'youtube') {
    const id = youtubeId(item.media_url ?? '');
    return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : '';
  }
  if (item.media_path) return fileUrl(item.media_path);
  // Photo fournie avec le site (public/images/galerie)
  return item.media_url ?? '';
}

export async function listItems({ includeDrafts = false } = {}) {
  let query = supabase
    .from('gallery_items')
    .select('*')
    .order('taken_on', { ascending: false, nullsFirst: false })
    .order('created_at', { ascending: false });
  if (!includeDrafts) query = query.eq('published', true);

  const { data, error } = await query;
  if (error) throw error;
  return data as GalleryItem[];
}

// Réduit les grandes photos avant l'envoi (téléphone → ~2000 px, JPEG 85 %)
async function shrinkImage(file: File, maxSide = 2000): Promise<{ blob: Blob; width: number; height: number }> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);

  if (scale === 1 && file.type === 'image/jpeg') return { blob: file, width, height };

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, width, height);
  const blob = await new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Conversion impossible'))), 'image/jpeg', 0.85)
  );
  return { blob, width, height };
}

function slug(name: string) {
  return name
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9.]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export interface NewItem {
  title: string;
  description: string;
  category: Category;
  taken_on: string | null;
  published: boolean;
}

export async function publishFile(file: File, meta: NewItem) {
  const isVideo = file.type.startsWith('video/');
  let body: Blob = file;
  let width: number | null = null;
  let height: number | null = null;
  let name = file.name;

  if (!isVideo) {
    const shrunk = await shrinkImage(file);
    body = shrunk.blob;
    width = shrunk.width;
    height = shrunk.height;
    name = name.replace(/\.\w+$/, '') + '.jpg';
  }

  const path = `${new Date().getFullYear()}/${crypto.randomUUID().slice(0, 8)}-${slug(name)}`;
  const { error: uploadError } = await supabase.storage
    .from(BUCKET)
    .upload(path, body, { contentType: isVideo ? file.type : 'image/jpeg', cacheControl: '31536000' });
  if (uploadError) throw uploadError;

  const { error } = await supabase
    .from('gallery_items')
    .insert({ ...meta, media_type: isVideo ? 'video' : 'image', media_path: path, width, height });
  if (error) {
    await supabase.storage.from(BUCKET).remove([path]);
    throw error;
  }
}

export async function publishYoutube(url: string, meta: NewItem) {
  if (!youtubeId(url)) throw new Error("Ce lien YouTube n'est pas reconnu.");
  const { error } = await supabase.from('gallery_items').insert({ ...meta, media_type: 'youtube', media_url: url });
  if (error) throw error;
}

export async function setPublished(id: string, published: boolean) {
  const { error } = await supabase.from('gallery_items').update({ published }).eq('id', id);
  if (error) throw error;
}

export async function deleteItem(item: GalleryItem) {
  const { error } = await supabase.from('gallery_items').delete().eq('id', item.id);
  if (error) throw error;
  if (item.media_path) await supabase.storage.from(BUCKET).remove([item.media_path]);
}
