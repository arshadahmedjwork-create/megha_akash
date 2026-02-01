/**
 * TypeScript types for Supabase Database
 * Auto-generated from database schema
 * 
 * To regenerate:
 * supabase gen types typescript --local > services/database.types.ts
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      alumni_submissions: {
        Row: {
          id: string
          created_at: string
          full_name: string
          institution: string
          batch_year: number
          roll_number: string
          date_of_birth: string
          email: string
          phone: string | null
          message_text: string | null
          audio_path: string | null
          video_path: string | null
          consent_given: boolean
          tags: string[]
          top_tag: string
          tag_scores: Json
          review_status: string
          admin_notes: string | null
          rejected: boolean
          designation: string | null
          work_place: string | null
          country: string | null
          instagram: string | null
        }
        Insert: {
          id: string
          created_at?: string
          full_name: string
          institution: string
          batch_year: number
          roll_number: string
          date_of_birth: string
          email: string
          phone?: string | null
          message_text?: string | null
          audio_path?: string | null
          video_path?: string | null
          consent_given: boolean
          tags: string[]
          top_tag: string
          tag_scores: Json
          review_status?: string
          admin_notes?: string | null
          rejected?: boolean
          rejection_reason?: string | null
          designation?: string | null
          work_place?: string | null
          country?: string | null
          instagram?: string | null
        }
        Update: {
          id?: string
          created_at?: string
          full_name?: string
          institution?: string
          batch_year?: number
          roll_number?: string
          date_of_birth?: string
          email?: string
          phone?: string | null
          message_text?: string | null
          audio_path?: string | null
          video_path?: string | null
          consent_given?: boolean
          tags?: string[]
          top_tag?: string
          tag_scores?: Json
          review_status?: string
          admin_notes?: string | null
          rejected?: boolean
          rejection_reason?: string | null
          designation?: string | null
          work_place?: string | null
          country?: string | null
          instagram?: string | null
        }
      }
      site_content: {
        Row: {
          id: string
          key: string
          value: string | null
          type: 'text' | 'image' | 'link'
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          id?: string
          key: string
          value?: string | null
          type: 'text' | 'image' | 'link'
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          id?: string
          key?: string
          value?: string | null
          type?: 'text' | 'image' | 'link'
          updated_at?: string
          updated_by?: string | null
        }
      }
      gallery_items: {
        Row: {
          id: string
          image_url: string
          caption: string | null
          sort_order: number
          is_visible: boolean
          created_at: string
        }
        Insert: {
          id?: string
          image_url: string
          caption?: string | null
          sort_order?: number
          is_visible?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          image_url?: string
          caption?: string | null
          sort_order?: number
          is_visible?: boolean
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
