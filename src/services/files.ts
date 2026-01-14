// Basic file metadata operations for the 'files' table and storage integration
import { supabase } from '../lib/supabaseClient';

export type FileRecord = {
  id: string;
  name: string;
  path: string;
  category?: string | null;
  size?: number | null;
  uploader_id?: string | null;
  download_count?: number;
  created_at?: string;
};

export const listFiles = async (opts: { q?: string; category?: string; limit?: number; offset?: number } = {}) => {
  const { q, category, limit = 20, offset = 0 } = opts;
  let query = supabase
    .from<FileRecord>('files')
    .select('*')
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1);

  if (category) query = query.eq('category', category);
  if (q) query = query.ilike('name', `%${q}%`);

  const { data, error } = await query;
  if (error) throw error;
  return data || [];
};

export const uploadFileToStorage = async (file: File, destinationPath: string) => {
  // bucket name: 'files' (create in Supabase storage)
  const { data, error } = await supabase.storage.from('files').upload(destinationPath, file, { cacheControl: '3600', upsert: false });
  if (error) throw error;
  return data;
};

export const insertFileRecord = async (record: Partial<FileRecord>) => {
  const { data, error } = await supabase.from('files').insert([record]).select().single();
  if (error) throw error;
  return data as FileRecord;
};

export const incrementDownloadCount = async (fileId: string) => {
  // Safe approach: server-side RPC is preferred — this increments optimistically
  const { data, error } = await supabase.from('files').update({ download_count: (supabase as any).raw('download_count + 1') }).eq('id', fileId);
  if (error) throw error;
  return data;
};
