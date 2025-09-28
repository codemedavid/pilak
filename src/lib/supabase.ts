import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      categories: {
        Row: {
          id: string;
          name: string;
          icon: string;
          description: string | null;
          sort_order: number;
          active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          name: string;
          icon: string;
          description?: string | null;
          sort_order?: number;
          active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          icon?: string;
          description?: string | null;
          sort_order?: number;
          active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      jewelry_products: {
        Row: {
          id: string;
          name: string;
          description: string;
          base_price: number;
          category: string;
          featured: boolean;
          available: boolean;
          image_url: string | null;
          images: string[] | null;
          materials: string[] | null;
          dimensions: Record<string, unknown> | null;
          weight: string | null;
          discount_price: number | null;
          discount_start_date: string | null;
          discount_end_date: string | null;
          discount_active: boolean;
          stock: number;
          sku: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          name: string;
          description: string;
          base_price: number;
          category: string;
          featured?: boolean;
          available?: boolean;
          image_url?: string | null;
          images?: string[] | null;
          materials?: string[] | null;
          dimensions?: Record<string, unknown> | null;
          weight?: string | null;
          discount_price?: number | null;
          discount_start_date?: string | null;
          discount_end_date?: string | null;
          discount_active?: boolean;
          stock?: number;
          sku?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string;
          base_price?: number;
          category?: string;
          featured?: boolean;
          available?: boolean;
          image_url?: string | null;
          images?: string[] | null;
          materials?: string[] | null;
          dimensions?: Record<string, unknown> | null;
          weight?: string | null;
          discount_price?: number | null;
          discount_start_date?: string | null;
          discount_end_date?: string | null;
          discount_active?: boolean;
          stock?: number;
          sku?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      jewelry_variants: {
        Row: {
          id: string;
          product_id: string;
          name: string;
          color: string;
          price: number;
          image_url: string | null;
          stock: number;
          available: boolean;
          created_at: string;
        };
        Insert: {
          id: string;
          product_id: string;
          name: string;
          color: string;
          price: number;
          image_url?: string | null;
          stock?: number;
          available?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          product_id?: string;
          name?: string;
          color?: string;
          price?: number;
          image_url?: string | null;
          stock?: number;
          available?: boolean;
          created_at?: string;
        };
      };
      jewelry_specifications: {
        Row: {
          id: string;
          product_id: string;
          name: string;
          value: string;
          type: string;
          created_at: string;
        };
        Insert: {
          id: string;
          product_id: string;
          name: string;
          value: string;
          type: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          product_id?: string;
          name?: string;
          value?: string;
          type?: string;
          created_at?: string;
        };
      };
      payment_methods: {
        Row: {
          id: string;
          name: string;
          account_number: string;
          account_name: string;
          qr_code_url: string;
          active: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          name: string;
          account_number: string;
          account_name: string;
          qr_code_url: string;
          active?: boolean;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          account_number?: string;
          account_name?: string;
          qr_code_url?: string;
          active?: boolean;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      shipping_options: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          price: number;
          estimated_days: string;
          available: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          name: string;
          description?: string | null;
          price: number;
          estimated_days: string;
          available?: boolean;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          price?: number;
          estimated_days?: string;
          available?: boolean;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      users: {
        Row: {
          id: string;
          email: string;
          name: string;
          phone: string | null;
          address: Record<string, unknown> | null;
          favorites: string[] | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          name: string;
          phone?: string | null;
          address?: Record<string, unknown> | null;
          favorites?: string[] | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          name?: string;
          phone?: string | null;
          address?: Record<string, unknown> | null;
          favorites?: string[] | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      orders: {
        Row: {
          id: string;
          user_id: string | null;
          items: Record<string, unknown>;
          total_price: number;
          shipping_address: Record<string, unknown>;
          payment_method_id: string | null;
          shipping_option_id: string | null;
          status: string;
          tracking_number: string | null;
          notes: string | null;
          order_date: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          items: Record<string, unknown>;
          total_price: number;
          shipping_address: Record<string, unknown>;
          payment_method_id?: string | null;
          shipping_option_id?: string | null;
          status?: string;
          tracking_number?: string | null;
          notes?: string | null;
          order_date?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          items?: Record<string, unknown>;
          total_price?: number;
          shipping_address?: Record<string, unknown>;
          payment_method_id?: string | null;
          shipping_option_id?: string | null;
          status?: string;
          tracking_number?: string | null;
          notes?: string | null;
          order_date?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      site_settings: {
        Row: {
          id: string;
          value: string;
          type: string;
          description: string | null;
          updated_at: string;
        };
        Insert: {
          id: string;
          value: string;
          type?: string;
          description?: string | null;
          updated_at?: string;
        };
        Update: {
          id?: string;
          value?: string;
          type?: string;
          description?: string | null;
          updated_at?: string;
        };
      };
    };
  };
};