export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      contractors: {
        Row: {
          available_now: boolean
          bonded: boolean
          created_at: string
          description: string
          email: string
          founded: number | null
          hours: string
          id: string
          initials: string
          insured: boolean
          licensed: boolean
          licenses: Json
          location: string
          name: string
          phone: string
          portfolio: Json
          projects_completed: string
          rating: number
          review_count: number
          service_area: string
          services: string[]
          team_size: string
          tint: string
          trades: string[]
          verified: boolean
          website: string
          years_in_business: number
        }
        Insert: {
          available_now?: boolean
          bonded?: boolean
          created_at?: string
          description?: string
          email?: string
          founded?: number | null
          hours?: string
          id: string
          initials?: string
          insured?: boolean
          licensed?: boolean
          licenses?: Json
          location?: string
          name: string
          phone?: string
          portfolio?: Json
          projects_completed?: string
          rating?: number
          review_count?: number
          service_area?: string
          services?: string[]
          team_size?: string
          tint?: string
          trades?: string[]
          verified?: boolean
          website?: string
          years_in_business?: number
        }
        Update: {
          available_now?: boolean
          bonded?: boolean
          created_at?: string
          description?: string
          email?: string
          founded?: number | null
          hours?: string
          id?: string
          initials?: string
          insured?: boolean
          licensed?: boolean
          licenses?: Json
          location?: string
          name?: string
          phone?: string
          portfolio?: Json
          projects_completed?: string
          rating?: number
          review_count?: number
          service_area?: string
          services?: string[]
          team_size?: string
          tint?: string
          trades?: string[]
          verified?: boolean
          website?: string
          years_in_business?: number
        }
        Relationships: []
      }
      conversations: {
        Row: {
          contractor_id: string | null
          created_at: string
          id: string
          initials: string
          last_message: string
          name: string
          online: boolean
          thread: Json
          time: string
          tint: string
          unread: number
          user_id: string | null
        }
        Insert: {
          contractor_id?: string | null
          created_at?: string
          id: string
          initials?: string
          last_message?: string
          name: string
          online?: boolean
          thread?: Json
          time?: string
          tint?: string
          unread?: number
          user_id?: string | null
        }
        Update: {
          contractor_id?: string | null
          created_at?: string
          id?: string
          initials?: string
          last_message?: string
          name?: string
          online?: boolean
          thread?: Json
          time?: string
          tint?: string
          unread?: number
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversations_contractor_id_fkey"
            columns: ["contractor_id"]
            isOneToOne: false
            referencedRelation: "contractors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversations_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          account_type: string
          avatar_url: string | null
          company: string
          created_at: string
          full_name: string
          id: string
          updated_at: string
        }
        Insert: {
          account_type?: string
          avatar_url?: string | null
          company?: string
          created_at?: string
          full_name?: string
          id: string
          updated_at?: string
        }
        Update: {
          account_type?: string
          avatar_url?: string | null
          company?: string
          created_at?: string
          full_name?: string
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      projects: {
        Row: {
          activity: Json
          budget: string
          created_at: string
          description: string
          files: Json
          id: string
          image: string
          location: string
          name: string
          owner_id: string | null
          posted: string
          progress: Json
          proposals: number
          proposals_summary: Json
          status: string
          status_step: number
          timeline: string
          trades: string[]
          type: string
          updated: string
          visibility: string
        }
        Insert: {
          activity?: Json
          budget?: string
          created_at?: string
          description?: string
          files?: Json
          id: string
          image?: string
          location?: string
          name: string
          owner_id?: string | null
          posted?: string
          progress?: Json
          proposals?: number
          proposals_summary?: Json
          status?: string
          status_step?: number
          timeline?: string
          trades?: string[]
          type?: string
          updated?: string
          visibility?: string
        }
        Update: {
          activity?: Json
          budget?: string
          created_at?: string
          description?: string
          files?: Json
          id?: string
          image?: string
          location?: string
          name?: string
          owner_id?: string | null
          posted?: string
          progress?: Json
          proposals?: number
          proposals_summary?: Json
          status?: string
          status_step?: number
          timeline?: string
          trades?: string[]
          type?: string
          updated?: string
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "projects_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      reviews: {
        Row: {
          author: string
          contractor_id: string | null
          created_at: string
          date: string
          has_photos: boolean
          id: string
          initials: string
          project: string
          rating: number
          ratings: Json
          text: string
          tint: string
        }
        Insert: {
          author: string
          contractor_id?: string | null
          created_at?: string
          date?: string
          has_photos?: boolean
          id: string
          initials?: string
          project?: string
          rating: number
          ratings?: Json
          text?: string
          tint?: string
        }
        Update: {
          author?: string
          contractor_id?: string | null
          created_at?: string
          date?: string
          has_photos?: boolean
          id?: string
          initials?: string
          project?: string
          rating?: number
          ratings?: Json
          text?: string
          tint?: string
        }
        Relationships: [
          {
            foreignKeyName: "reviews_contractor_id_fkey"
            columns: ["contractor_id"]
            isOneToOne: false
            referencedRelation: "contractors"
            referencedColumns: ["id"]
          },
        ]
      }
      saved_items: {
        Row: {
          contractor_id: string | null
          created_at: string
          id: number
          kind: string
          payload: Json
          project_id: string | null
          saved_on: string
          user_id: string | null
        }
        Insert: {
          contractor_id?: string | null
          created_at?: string
          id?: never
          kind: string
          payload?: Json
          project_id?: string | null
          saved_on?: string
          user_id?: string | null
        }
        Update: {
          contractor_id?: string | null
          created_at?: string
          id?: never
          kind?: string
          payload?: Json
          project_id?: string | null
          saved_on?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "saved_items_contractor_id_fkey"
            columns: ["contractor_id"]
            isOneToOne: false
            referencedRelation: "contractors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "saved_items_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "saved_items_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      team_members: {
        Row: {
          created_at: string
          email: string
          id: number
          initials: string
          joined: string
          name: string
          owner_id: string | null
          projects: number
          role: string
          role_tint: string
          status: string
          tint: string
        }
        Insert: {
          created_at?: string
          email?: string
          id?: never
          initials?: string
          joined?: string
          name: string
          owner_id?: string | null
          projects?: number
          role?: string
          role_tint?: string
          status?: string
          tint?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: never
          initials?: string
          joined?: string
          name?: string
          owner_id?: string | null
          projects?: number
          role?: string
          role_tint?: string
          status?: string
          tint?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_members_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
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
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
