/**
 * Supabase Database Types
 *
 * These types are generated from the database schema and provide
 * full type safety for Supabase queries.
 *
 * To regenerate: npx supabase gen types typescript --project-id <project-id>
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
      companies: {
        Row: {
          id: string
          created_at: string
          name: string
          logo: string | null
          colors: Json
          voice: string
          plan: 'starter' | 'pro' | 'business' | 'enterprise'
        }
        Insert: {
          id?: string
          created_at?: string
          name: string
          logo?: string | null
          colors?: Json
          voice?: string
          plan?: 'starter' | 'pro' | 'business' | 'enterprise'
        }
        Update: {
          id?: string
          created_at?: string
          name?: string
          logo?: string | null
          colors?: Json
          voice?: string
          plan?: 'starter' | 'pro' | 'business' | 'enterprise'
        }
      }
      users: {
        Row: {
          id: string
          email: string
          role: 'admin' | 'user' | 'viewer'
          company_id: string | null
          created_at: string
        }
        Insert: {
          id: string
          email: string
          role?: 'admin' | 'user' | 'viewer'
          company_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          email?: string
          role?: 'admin' | 'user' | 'viewer'
          company_id?: string | null
          created_at?: string
        }
      }
      subscriptions: {
        Row: {
          id: string
          company_id: string
          plan: 'starter' | 'pro' | 'business' | 'enterprise'
          start_date: string
          end_date: string
          videos_limit: number
          created_at: string
        }
        Insert: {
          id?: string
          company_id: string
          plan: 'starter' | 'pro' | 'business' | 'enterprise'
          start_date?: string
          end_date: string
          videos_limit: number
          created_at?: string
        }
        Update: {
          id?: string
          company_id?: string
          plan?: 'starter' | 'pro' | 'business' | 'enterprise'
          start_date?: string
          end_date?: string
          videos_limit?: number
          created_at?: string
        }
      }
      templates: {
        Row: {
          id: string
          created_at: string
          company_id: string | null
          name: string
          colors: Json | null
          logo: string | null
          voice: string | null
          structure: Json
        }
        Insert: {
          id?: string
          created_at?: string
          company_id?: string | null
          name: string
          colors?: Json | null
          logo?: string | null
          voice?: string | null
          structure: Json
        }
        Update: {
          id?: string
          created_at?: string
          company_id?: string | null
          name?: string
          colors?: Json | null
          logo?: string | null
          voice?: string | null
          structure?: Json
        }
      }
      videos: {
        Row: {
          id: number
          created_at: string
          user_id: string | null
          company_id: string
          inputs: Json
          plantilla_id: string | null
          status: 'pending' | 'processing' | 'completed' | 'failed'
          result_url: string | null
          thumbnail_url: string | null
        }
        Insert: {
          id?: number
          created_at?: string
          user_id?: string | null
          company_id: string
          inputs: Json
          plantilla_id?: string | null
          status?: 'pending' | 'processing' | 'completed' | 'failed'
          result_url?: string | null
          thumbnail_url?: string | null
        }
        Update: {
          id?: number
          created_at?: string
          user_id?: string | null
          company_id?: string
          inputs?: Json
          plantilla_id?: string | null
          status?: 'pending' | 'processing' | 'completed' | 'failed'
          result_url?: string | null
          thumbnail_url?: string | null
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

// Helper types for easier usage
export type Company = Database['public']['Tables']['companies']['Row']
export type User = Database['public']['Tables']['users']['Row']
export type Subscription = Database['public']['Tables']['subscriptions']['Row']
export type Template = Database['public']['Tables']['templates']['Row']
export type Video = Database['public']['Tables']['videos']['Row']

export type CompanyColors = {
  primary: string
  secondary: string
  accent: string
}

export type VideoStatus = 'pending' | 'processing' | 'completed' | 'failed'
export type UserRole = 'admin' | 'user' | 'viewer'
export type PlanType = 'starter' | 'pro' | 'business' | 'enterprise'
