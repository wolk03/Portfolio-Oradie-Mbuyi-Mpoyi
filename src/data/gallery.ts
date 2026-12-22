import type { Category, GalleryItem } from '../lib/gallery';

// Photos fournies avec le site (dans public/images/galerie).
// Elles s'affichent même sans Supabase ; les publications faites depuis /admin s'ajoutent devant.
const photos: { file: string; title: string; category: Category; width: number; height: number; description?: string }[] = [
  { file: 'diagia-pupitre', title: 'Présentation de DiagIA', category: 'projet', width: 862, height: 1080 },
  { file: 'diagia-demonstration', title: 'Démonstration de DiagIA', category: 'projet', width: 1080, height: 720 },
  { file: 'diagia-ecran', title: 'DiagIA à l’écran', category: 'projet', width: 720, height: 1080 },
  { file: 'diagia-preparation', title: 'Avant la présentation de DiagIA', category: 'projet', width: 1080, height: 720 },
  { file: 'diagia-poste-travail', title: 'Au poste pendant la démonstration', category: 'projet', width: 1080, height: 720 },
  { file: 'excellentia-table', title: 'Bénévolat avec Excellentia RDC', category: 'evenement', width: 1080, height: 660 },
  { file: 'excellentia-tente', title: 'Sous la tente, Excellentia RDC', category: 'evenement', width: 1080, height: 721 },
  { file: 'excellentia-concentration', title: 'Concentration, Excellentia RDC', category: 'evenement', width: 721, height: 1080 },
  { file: 'excellentia-equipe-2', title: 'L’équipe Excellentia RDC', category: 'evenement', width: 1080, height: 721 },
  { file: 'excellentia-atelier', title: 'Atelier, Excellentia RDC', category: 'evenement', width: 1080, height: 721 },
  { file: 'session-code-1', title: 'Session de code', category: 'activite', width: 810, height: 1080 },
  { file: 'session-code-2', title: 'Session de code', category: 'activite', width: 810, height: 1080 },
  { file: 'poste-double-ecran', title: 'Au poste de travail', category: 'activite', width: 607, height: 1080 },
  { file: 'portrait-balcon', title: 'Portrait', category: 'activite', width: 720, height: 1080 },
  { file: 'portrait-chemise', title: 'Portrait', category: 'activite', width: 1011, height: 1080 },
];

export const localGallery: GalleryItem[] = photos.map((p) => ({
  id: `local-${p.file}`,
  title: p.title,
  description: p.description ?? '',
  category: p.category,
  media_type: 'image',
  media_path: null,
  media_url: `/images/galerie/${p.file}.jpg`,
  width: p.width,
  height: p.height,
  taken_on: null,
  published: true,
  created_at: '',
}));
