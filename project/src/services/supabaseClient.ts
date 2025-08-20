// Supabase client configuration
// This file is ready for Supabase integration when you're ready to deploy

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

// Create Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Storage bucket names (you'll create these in your Supabase dashboard)
export const STORAGE_BUCKETS = {
  ARCHIVE_IMAGES: 'archive-images',
  ARCHIVE_DOCUMENTS: 'archive-documents', 
  ARCHIVE_VIDEOS: 'archive-videos'
} as const

// Helper function to get public URL for a file
export const getPublicUrl = (bucket: string, filePath: string) => {
  const { data } = supabase.storage.from(bucket).getPublicUrl(filePath)
  return data.publicUrl
}

// Helper function to upload a file
export const uploadFile = async (
  bucket: string, 
  filePath: string, 
  file: File
) => {
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(filePath, file)
  
  if (error) {
    console.error('Upload error:', error)
    return { data: null, error }
  }
  
  return { data, error: null }
}

// Helper function to delete a file
export const deleteFile = async (bucket: string, filePath: string) => {
  const { data, error } = await supabase.storage
    .from(bucket)
    .remove([filePath])
  
  return { data, error }
}