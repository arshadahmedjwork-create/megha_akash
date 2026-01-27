import { supabase } from './supabaseClient';
import type { SiteContent, GalleryItem } from '../types';

export const contentService = {
    // --- Site Content (Hero, etc) ---

    async getSiteContent(keys?: string[]) {
        let query = supabase.from('site_content').select('*');
        if (keys && keys.length > 0) {
            query = query.in('key', keys);
        }
        const { data, error } = await query;
        if (error) throw error;
        return data as SiteContent[];
    },

    async updateSiteContent(key: string, value: string, type: 'text' | 'image' | 'link' = 'text') {
        // Upsert logic
        const { data, error } = await supabase
            .from('site_content')
            .upsert({ key, value, type }, { onConflict: 'key' })
            .select()
            .single();

        if (error) throw error;
        return data as SiteContent;
    },

    // --- Gallery Items ---

    async getGalleryItems(ensureVisible = false) {
        let query = supabase
            .from('gallery_items')
            .select('*')
            .order('sort_order', { ascending: true });

        if (ensureVisible) {
            query = query.eq('is_visible', true);
        }

        const { data, error } = await query;
        if (error) throw error;
        return data as GalleryItem[];
    },

    async createGalleryItem(imageUrl: string, caption?: string) {
        // Get max sort order to append
        const { data: maxOrderData } = await supabase
            .from('gallery_items')
            .select('sort_order')
            .order('sort_order', { ascending: false })
            .limit(1);

        const nextOrder = (maxOrderData?.[0]?.sort_order || 0) + 1;

        const { data, error } = await supabase
            .from('gallery_items')
            .insert({ image_url: imageUrl, caption, sort_order: nextOrder })
            .select()
            .single();

        if (error) throw error;
        return data as GalleryItem;
    },

    async updateGalleryItem(id: string, updates: Partial<GalleryItem>) {
        const { data, error } = await supabase
            .from('gallery_items')
            .update({
                caption: updates.caption,
                sort_order: updates.sort_order, // was sortOrder
                is_visible: updates.is_visible  // was isVisible
            })
            .eq('id', id)
            .select()
            .single();

        if (error) throw error;
        return data as GalleryItem;
    },

    async deleteGalleryItem(id: string) {
        const { error } = await supabase
            .from('gallery_items')
            .delete()
            .eq('id', id);
        if (error) throw error;
    },

    async reorderGalleryItems(items: { id: string; sort_order: number }[]) {
        // ...
        const promises = items.map(item =>
            supabase.from('gallery_items').update({ sort_order: item.sort_order }).eq('id', item.id)
        );
        await Promise.all(promises);
    }
};
