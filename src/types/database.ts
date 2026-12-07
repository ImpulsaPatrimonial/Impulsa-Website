/**
 * Tipos de columnas relevantes de Supabase.
 * Cuando el proyecto esté vinculado: `npx supabase gen types typescript --linked > src/types/database.ts`
 * y sustituya este stub por el generado.
 */
import type { PostType } from '@/content/blog'

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      blog_posts: {
        Row: {
          id: string
          slug: string
          title: string
          excerpt: string | null
          content_html: string
          cover_image_url: string | null
          cover_image_alt: string | null
          category_id: string | null
          tags: string[]
          post_type: PostType
          author_name: string | null
          author_role: string | null
          author_bio: string | null
          reading_minutes: number | null
          featured: boolean
          status: 'draft' | 'published'
          published_at: string | null
          seo_title: string | null
          seo_description: string | null
          created_by: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          slug: string
          title: string
          excerpt?: string | null
          content_html?: string
          cover_image_url?: string | null
          cover_image_alt?: string | null
          category_id?: string | null
          tags?: string[]
          post_type?: PostType
          author_name?: string | null
          author_role?: string | null
          author_bio?: string | null
          reading_minutes?: number | null
          featured?: boolean
          status?: 'draft' | 'published'
          published_at?: string | null
          seo_title?: string | null
          seo_description?: string | null
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          slug?: string
          title?: string
          excerpt?: string | null
          content_html?: string
          cover_image_url?: string | null
          cover_image_alt?: string | null
          category_id?: string | null
          tags?: string[]
          post_type?: PostType
          author_name?: string | null
          author_role?: string | null
          author_bio?: string | null
          reading_minutes?: number | null
          featured?: boolean
          status?: 'draft' | 'published'
          published_at?: string | null
          seo_title?: string | null
          seo_description?: string | null
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
  }
}
