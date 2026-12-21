import { supabase, type ContactMessage } from './supabase';

export type StoredMessage = Required<ContactMessage> & { read: boolean };

export async function listMessages() {
  const { data, error } = await supabase
    .from('contact_messages')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data as StoredMessage[];
}

export async function setRead(id: string, read: boolean) {
  const { error } = await supabase.from('contact_messages').update({ read }).eq('id', id);
  if (error) throw error;
}

export async function deleteMessage(id: string) {
  const { error } = await supabase.from('contact_messages').delete().eq('id', id);
  if (error) throw error;
}
