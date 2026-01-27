
import React, { useState, useEffect } from 'react';
import { contentService } from '../../services/contentService';
import { SiteContent, GalleryItem } from '../../types';
import AdminNav from './components/AdminNav';
import { Image, Save, Trash2, Plus, Eye, EyeOff, Layout, Quote, BookOpen, Megaphone } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '../../services/supabaseClient';

type TabType = 'hero' | 'legacy' | 'testimonial' | 'cta' | 'gallery';

export default function ContentPage({ onLogout }: { onLogout: () => void }) {
    const [activeTab, setActiveTab] = useState<TabType>('hero');
    const [isLoading, setIsLoading] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    // All content state
    const [content, setContent] = useState<Record<string, string>>({});

    // Gallery State
    const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
    const [newImageCaption, setNewImageCaption] = useState('');
    const [newImageUrl, setNewImageUrl] = useState('');
    const [uploading, setUploading] = useState(false);
    const [fileToUpload, setFileToUpload] = useState<File | null>(null);

    // Content keys for each section
    const heroKeys = ['hero_badge', 'hero_headline', 'hero_subheadline', 'hero_cta_label'];
    const legacyKeys = [
        'legacy_title_lead', 'legacy_title_typed', 'legacy_intro',
        'pillar_1_title', 'pillar_1_desc',
        'pillar_2_title', 'pillar_2_desc',
        'pillar_3_title', 'pillar_3_desc'
    ];
    const testimonialKeys = ['testimonial_quote', 'testimonial_author', 'testimonial_batch'];
    const ctaKeys = ['cta_title', 'cta_subtitle'];

    useEffect(() => {
        loadData();
    }, [activeTab]);

    const loadData = async () => {
        setIsLoading(true);
        try {
            if (activeTab === 'gallery') {
                const items = await contentService.getGalleryItems();
                setGalleryItems(items);
            } else {
                // Load all content keys at once
                const allKeys = [...heroKeys, ...legacyKeys, ...testimonialKeys, ...ctaKeys];
                const data = await contentService.getSiteContent(allKeys);
                const contentMap: Record<string, string> = {};
                data.forEach(item => contentMap[item.key] = item.value);
                setContent(contentMap);
            }
        } catch (e: any) {
            toast.error('Failed to load content: ' + e.message);
        } finally {
            setIsLoading(false);
        }
    };

    const updateContent = (key: string, value: string) => {
        setContent(prev => ({ ...prev, [key]: value }));
    };

    const saveSection = async (keys: string[], sectionName: string) => {
        setIsSaving(true);
        try {
            await Promise.all(
                keys.map(key => contentService.updateSiteContent(key, content[key] || ''))
            );
            toast.success(`${sectionName} updated!`);
        } catch (e: any) {
            toast.error(`Failed to save ${sectionName}: ` + e.message);
        } finally {
            setIsSaving(false);
        }
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files || e.target.files.length === 0) {
            setFileToUpload(null);
            return;
        }
        setFileToUpload(e.target.files[0]);
    };

    const uploadImage = async (): Promise<string | null> => {
        if (!fileToUpload) return null;
        try {
            setUploading(true);
            const fileExt = fileToUpload.name.split('.').pop();
            const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 15)}.${fileExt}`;
            const { error: uploadError } = await supabase.storage
                .from('site-assets')
                .upload(fileName, fileToUpload);
            if (uploadError) throw uploadError;
            const { data } = supabase.storage.from('site-assets').getPublicUrl(fileName);
            return data.publicUrl;
        } catch (error: any) {
            toast.error('Error uploading image: ' + error.message);
            return null;
        } finally {
            setUploading(false);
        }
    };

    const handleAddGalleryItem = async () => {
        let finalImageUrl = newImageUrl;
        if (fileToUpload) {
            const uploadedUrl = await uploadImage();
            if (uploadedUrl) finalImageUrl = uploadedUrl;
            else return;
        }
        if (!finalImageUrl) {
            toast.error("Image is required (upload or URL)");
            return;
        }
        try {
            await contentService.createGalleryItem(finalImageUrl, newImageCaption);
            setNewImageUrl('');
            setNewImageCaption('');
            setFileToUpload(null);
            const fileInput = document.getElementById('gallery-upload') as HTMLInputElement;
            if (fileInput) fileInput.value = '';
            loadData();
            toast.success('Image added to gallery');
        } catch (e: any) {
            toast.error('Failed to add image: ' + e.message);
        }
    };

    const toggleVisibility = async (item: GalleryItem) => {
        try {
            await contentService.updateGalleryItem(item.id, { is_visible: !item.is_visible });
            loadData();
        } catch (e: any) {
            toast.error('Failed to update visibility');
        }
    };

    const deleteItem = async (id: string) => {
        if (!confirm("Are you sure?")) return;
        try {
            await contentService.deleteGalleryItem(id);
            loadData();
            toast.success("Item deleted");
        } catch (e: any) {
            toast.error("Failed to delete: " + e.message);
        }
    };

    const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
        { id: 'hero', label: 'Hero', icon: <Layout size={18} /> },
        { id: 'legacy', label: 'Legacy', icon: <BookOpen size={18} /> },
        { id: 'testimonial', label: 'Testimonial', icon: <Quote size={18} /> },
        { id: 'cta', label: 'CTA', icon: <Megaphone size={18} /> },
        { id: 'gallery', label: 'Gallery', icon: <Image size={18} /> },
    ];

    const InputField = ({ label, fieldKey, placeholder, multiline = false }: { label: string; fieldKey: string; placeholder: string; multiline?: boolean }) => (
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            {multiline ? (
                <textarea
                    className="w-full p-2 border rounded-md text-gray-900"
                    rows={3}
                    value={content[fieldKey] || ''}
                    onChange={e => updateContent(fieldKey, e.target.value)}
                    placeholder={placeholder}
                />
            ) : (
                <input
                    type="text"
                    className="w-full p-2 border rounded-md text-gray-900"
                    value={content[fieldKey] || ''}
                    onChange={e => updateContent(fieldKey, e.target.value)}
                    placeholder={placeholder}
                />
            )}
        </div>
    );

    const SaveButton = ({ onClick }: { onClick: () => void }) => (
        <button
            onClick={onClick}
            disabled={isSaving}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:bg-blue-400"
        >
            <Save size={18} /> {isSaving ? 'Saving...' : 'Save Changes'}
        </button>
    );

    return (
        <div className="min-h-screen bg-slate-100 font-sans">
            <AdminNav onLogout={onLogout} />

            <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                <h1 className="text-2xl font-bold text-gray-900 mb-6">Content Management</h1>

                {/* Tabs */}
                <div className="flex flex-wrap gap-2 border-b border-gray-200 mb-6">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`pb-2 px-3 flex items-center gap-2 ${activeTab === tab.id ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            {tab.icon} {tab.label}
                        </button>
                    ))}
                </div>

                {isLoading && <p className="text-gray-500">Loading...</p>}

                {/* Hero Editor */}
                {activeTab === 'hero' && !isLoading && (
                    <div className="bg-white p-6 rounded-xl shadow-sm space-y-6 max-w-2xl">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">Hero Section</h2>
                        <InputField label="Badge Text" fieldKey="hero_badge" placeholder="e.g. 60th Anniversary" />
                        <InputField label="Headline" fieldKey="hero_headline" placeholder="e.g. 60 Years of St. Joseph's" />
                        <InputField label="Subheadline" fieldKey="hero_subheadline" placeholder="e.g. To commemorate our 60th milestone..." multiline />
                        <InputField label="CTA Button Label" fieldKey="hero_cta_label" placeholder="e.g. Share Your Memory" />
                        <SaveButton onClick={() => saveSection(heroKeys, 'Hero section')} />
                    </div>
                )}

                {/* Legacy Editor */}
                {activeTab === 'legacy' && !isLoading && (
                    <div className="bg-white p-6 rounded-xl shadow-sm space-y-6 max-w-2xl">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">Legacy Section</h2>

                        <div className="border-b pb-4 space-y-4">
                            <h3 className="font-medium text-gray-700">Section Title</h3>
                            <InputField label="Title Lead" fieldKey="legacy_title_lead" placeholder="e.g. A Legacy of" />
                            <InputField label="Title Typed" fieldKey="legacy_title_typed" placeholder="e.g. Excellence" />
                        </div>

                        <InputField label="Introduction Text" fieldKey="legacy_intro" placeholder="For six decades, our institution..." multiline />

                        <div className="border-t pt-4 space-y-4">
                            <h3 className="font-medium text-gray-700">Pillar Cards</h3>

                            <div className="grid gap-4 p-4 bg-slate-50 rounded-lg">
                                <p className="text-sm text-gray-500 font-medium">Pillar 1 (Knowledge)</p>
                                <InputField label="Title" fieldKey="pillar_1_title" placeholder="Knowledge" />
                                <InputField label="Description" fieldKey="pillar_1_desc" placeholder="A tradition of learning..." />
                            </div>

                            <div className="grid gap-4 p-4 bg-slate-50 rounded-lg">
                                <p className="text-sm text-gray-500 font-medium">Pillar 2 (Character)</p>
                                <InputField label="Title" fieldKey="pillar_2_title" placeholder="Character" />
                                <InputField label="Description" fieldKey="pillar_2_desc" placeholder="Values that stay..." />
                            </div>

                            <div className="grid gap-4 p-4 bg-slate-50 rounded-lg">
                                <p className="text-sm text-gray-500 font-medium">Pillar 3 (Community)</p>
                                <InputField label="Title" fieldKey="pillar_3_title" placeholder="Community" />
                                <InputField label="Description" fieldKey="pillar_3_desc" placeholder="A network that carries..." />
                            </div>
                        </div>

                        <SaveButton onClick={() => saveSection(legacyKeys, 'Legacy section')} />
                    </div>
                )}

                {/* Testimonial Editor */}
                {activeTab === 'testimonial' && !isLoading && (
                    <div className="bg-white p-6 rounded-xl shadow-sm space-y-6 max-w-2xl">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">Testimonial Section</h2>
                        <InputField label="Quote" fieldKey="testimonial_quote" placeholder="St. Joseph's shaped not just my career..." multiline />
                        <InputField label="Author Name" fieldKey="testimonial_author" placeholder="e.g. Distinguished Alumni" />
                        <InputField label="Batch / Class" fieldKey="testimonial_batch" placeholder="e.g. Class of 1985" />
                        <SaveButton onClick={() => saveSection(testimonialKeys, 'Testimonial section')} />
                    </div>
                )}

                {/* CTA Editor */}
                {activeTab === 'cta' && !isLoading && (
                    <div className="bg-white p-6 rounded-xl shadow-sm space-y-6 max-w-2xl">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">Call-to-Action Section</h2>
                        <InputField label="Title" fieldKey="cta_title" placeholder="e.g. Your Story Matters" />
                        <InputField label="Subtitle" fieldKey="cta_subtitle" placeholder="Be part of our 60-year legacy..." multiline />
                        <SaveButton onClick={() => saveSection(ctaKeys, 'CTA section')} />
                    </div>
                )}

                {/* Gallery Editor */}
                {activeTab === 'gallery' && !isLoading && (
                    <div className="space-y-8">
                        <div className="bg-white p-6 rounded-xl shadow-sm max-w-2xl">
                            <h3 className="text-lg font-medium mb-4">Add Gallery Image</h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Upload Image...</label>
                                    <input
                                        id="gallery-upload"
                                        type="file"
                                        accept="image/*"
                                        onChange={handleFileUpload}
                                        className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-violet-50 file:text-violet-700 hover:file:bg-violet-100"
                                    />
                                    <p className="text-xs text-slate-500 mt-1">Or enter URL manually below</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">...or use Image URL</label>
                                    <input
                                        type="text"
                                        placeholder="https://example.com/image.jpg"
                                        className="w-full border p-2 rounded text-gray-900"
                                        value={newImageUrl}
                                        onChange={(e) => setNewImageUrl(e.target.value)}
                                        disabled={!!fileToUpload}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Caption</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Class of 1995 Reunion"
                                        className="w-full border p-2 rounded text-gray-900"
                                        value={newImageCaption}
                                        onChange={(e) => setNewImageCaption(e.target.value)}
                                    />
                                </div>
                            </div>
                            <button
                                onClick={handleAddGalleryItem}
                                disabled={uploading || (!fileToUpload && !newImageUrl)}
                                className={`mt-6 flex items-center gap-2 px-4 py-2 rounded-md text-white transition-colors ${uploading || (!fileToUpload && !newImageUrl) ? 'bg-slate-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'}`}
                            >
                                {uploading ? (
                                    <><div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div> Uploading...</>
                                ) : (
                                    <><Plus size={18} /> Add to Gallery</>
                                )}
                            </button>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-sm">
                            <h3 className="text-lg font-medium mb-4">Current Gallery Items</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {galleryItems.map(item => (
                                    <div key={item.id} className={`border rounded-lg p-3 ${!item.is_visible ? 'opacity-50' : ''}`}>
                                        <div className="aspect-video bg-gray-100 mb-2 rounded overflow-hidden">
                                            <img src={item.image_url} alt={item.caption} className="w-full h-full object-cover" />
                                        </div>
                                        <p className="text-sm font-medium truncate text-gray-900">{item.caption || 'No caption'}</p>
                                        <div className="flex justify-between items-center mt-3">
                                            <button onClick={() => toggleVisibility(item)} className="text-gray-600 hover:text-blue-600" title={item.is_visible ? "Hide" : "Show"}>
                                                {item.is_visible ? <Eye size={18} /> : <EyeOff size={18} />}
                                            </button>
                                            <button onClick={() => deleteItem(item.id)} className="text-red-500 hover:text-red-700">
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                                {galleryItems.length === 0 && (
                                    <p className="text-gray-500 col-span-full text-center py-8">No images in gallery yet.</p>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
