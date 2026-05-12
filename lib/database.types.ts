export interface Database {
  public: {
    Tables: {
      ig_feeds: {
        Row: {
          id: string;
          media_url: string;
          original_url: string | null;
          caption: string | null;
          ai_summary: string | null;
          permalink: string | null;
          posted_at: string | null;
          synced_at: string | null;
        };
        Insert: {
          id: string;
          media_url: string;
          original_url?: string | null;
          caption?: string | null;
          ai_summary?: string | null;
          permalink?: string | null;
          posted_at?: string | null;
          synced_at?: string | null;
        };
        Update: {
          id?: string;
          media_url?: string;
          original_url?: string | null;
          caption?: string | null;
          ai_summary?: string | null;
          permalink?: string | null;
          posted_at?: string | null;
          synced_at?: string | null;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}
