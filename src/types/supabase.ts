export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          avatar_url: string | null;
          role: "admin" | "user";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          avatar_url?: string | null;
          role?: "admin" | "user";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string | null;
          avatar_url?: string | null;
          role?: "admin" | "user";
          created_at?: string;
          updated_at?: string;
        };
      };
      diseases: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string;
          detailed_description: string | null;
          symptoms: string[];
          category: string | null;
          is_visible: boolean;
          is_featured: boolean;
          image_url: string | null;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          description: string;
          detailed_description?: string | null;
          symptoms?: string[];
          category?: string | null;
          is_visible?: boolean;
          is_featured?: boolean;
          image_url?: string | null;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          description?: string;
          detailed_description?: string | null;
          symptoms?: string[];
          category?: string | null;
          is_visible?: boolean;
          is_featured?: boolean;
          image_url?: string | null;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      remedies: {
        Row: {
          id: string;
          name: string;
          slug: string;
          scientific_name: string | null;
          description: string;
          preparation: string | null;
          usage_instructions: string | null;
          dosage: string | null;
          duration: string | null;
          safety_precautions: string[];
          ingredients: string[];
          category: string | null;
          image_url: string | null;
          is_visible: boolean;
          is_featured: boolean;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          scientific_name?: string | null;
          description: string;
          preparation?: string | null;
          usage_instructions?: string | null;
          dosage?: string | null;
          duration?: string | null;
          safety_precautions?: string[];
          ingredients?: string[];
          category?: string | null;
          image_url?: string | null;
          is_visible?: boolean;
          is_featured?: boolean;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          scientific_name?: string | null;
          description?: string;
          preparation?: string | null;
          usage_instructions?: string | null;
          dosage?: string | null;
          duration?: string | null;
          safety_precautions?: string[];
          ingredients?: string[];
          category?: string | null;
          image_url?: string | null;
          is_visible?: boolean;
          is_featured?: boolean;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      disease_remedies: {
        Row: {
          id: string;
          disease_id: string;
          remedy_id: string;
          effectiveness: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          disease_id: string;
          remedy_id: string;
          effectiveness?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          disease_id?: string;
          remedy_id?: string;
          effectiveness?: string | null;
          created_at?: string;
        };
      };
      activity_log: {
        Row: {
          id: string;
          user_id: string | null;
          action: string;
          details: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          action: string;
          details?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          action?: string;
          details?: string | null;
          created_at?: string;
        };
      };
      site_settings: {
        Row: {
          id: string;
          key: string;
          value: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          key: string;
          value: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          key?: string;
          value?: string;
          updated_at?: string;
        };
      };
      newsletter_subscribers: {
        Row: {
          id: string;
          email: string;
          subscribed_at: string;
          is_active: boolean;
        };
        Insert: {
          id?: string;
          email: string;
          subscribed_at?: string;
          is_active?: boolean;
        };
        Update: {
          id?: string;
          email?: string;
          subscribed_at?: string;
          is_active?: boolean;
        };
      };
    };
  };
}

// Convenience type aliases
export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Disease = Database["public"]["Tables"]["diseases"]["Row"];
export type Remedy = Database["public"]["Tables"]["remedies"]["Row"];
export type DiseaseRemedy = Database["public"]["Tables"]["disease_remedies"]["Row"];
export type ActivityLog = Database["public"]["Tables"]["activity_log"]["Row"];
export type SiteSetting = Database["public"]["Tables"]["site_settings"]["Row"];
export type NewsletterSubscriber = Database["public"]["Tables"]["newsletter_subscribers"]["Row"];
