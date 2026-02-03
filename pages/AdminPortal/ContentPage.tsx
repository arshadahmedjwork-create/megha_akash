import React, { useState, useEffect } from 'react';
import { contentService } from '../../services/contentService';
import { SiteContent, GalleryItem } from '../../types';
import AdminNav from './components/AdminNav';
import { Save, Trash2, Plus, Layout, Quote, BookOpen, Megaphone, Film, Maximize2, X, Smartphone, Monitor, Grid, RotateCcw, Type, Palette, Users, PenTool } from 'lucide-react';
import { HeroCTA } from '../../components/HeroCTA';
import { toast } from 'sonner';
import { supabase } from '../../services/supabaseClient';

type TabType = 'hero' | 'legacy' | 'testimonial' | 'gallery' | 'carousel' | 'founders' | 'author';

export default function ContentPage({ onLogout }: { onLogout: () => void }) {
    const [activeTab, setActiveTab] = useState<TabType>('hero');
    const [isLoading, setIsLoading] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    // All content state
    const [content, setContent] = useState<Record<string, string>>({});

    // Carousel State
    const [carouselImages, setCarouselImages] = useState<string[]>([]);
    const [newCarouselUrl, setNewCarouselUrl] = useState('');

    // Gallery State Removed
    const [uploading, setUploading] = useState(false);
    const [fileToUpload, setFileToUpload] = useState<File | null>(null);
    const [showPreview, setShowPreview] = useState(false);
    const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
    const [showGrid, setShowGrid] = useState(true);

    // Content keys for each section
    const heroKeys = [
        'hero_badge', 'hero_headline', 'hero_subheadline', 'hero_cta_label',
        'hero_badge_x', 'hero_badge_y', 'hero_headline_x', 'hero_headline_y',
        'hero_badge_x_mobile', 'hero_badge_y_mobile', 'hero_headline_x_mobile', 'hero_headline_y_mobile',
        'hero_headline_size', 'hero_headline_spacing', 'hero_badge_size', 'hero_badge_spacing',
        'hero_headline_size_mobile', 'hero_headline_spacing_mobile', 'hero_badge_size_mobile', 'hero_badge_spacing_mobile'
    ];
    const legacyKeys = [
        'legacy_title_lead', 'legacy_title_typed', 'legacy_intro',
        'pillar_1_title', 'pillar_1_desc',
        'pillar_2_title', 'pillar_2_desc',
        'pillar_3_title', 'pillar_3_desc'
    ];
    const testimonialKeys = ['testimonial_quote', 'testimonial_author', 'testimonial_batch'];
    const carouselKeys = ['carousel_images'];

    useEffect(() => {
        loadData();
    }, [activeTab]);

    useEffect(() => {
        if (content['carousel_images']) {
            try {
                const images = JSON.parse(content['carousel_images']);
                if (Array.isArray(images)) setCarouselImages(images);
            } catch (e) {
                console.error("Failed to parse carousel images", e);
                setCarouselImages([]);
            }
        }
    }, [content]);

    const loadData = async () => {
        setIsLoading(true);
        try {
            {
                // Load all content keys including carousel
                const allKeys = [...heroKeys, ...legacyKeys, ...testimonialKeys, ...carouselKeys];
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

    const handleAddCarouselImage = async () => {
        let finalImageUrl = newCarouselUrl;
        if (fileToUpload) {
            const uploadedUrl = await uploadImage();
            if (uploadedUrl) finalImageUrl = uploadedUrl;
            else return;
        }
        if (!finalImageUrl) {
            toast.error("Image is required");
            return;
        }

        const updatedImages = [...carouselImages, finalImageUrl];
        setCarouselImages(updatedImages);
        updateContent('carousel_images', JSON.stringify(updatedImages));

        setNewCarouselUrl('');
        setFileToUpload(null);
        const fileInput = document.getElementById('carousel-upload') as HTMLInputElement;
        if (fileInput) fileInput.value = '';
        toast.success("Image added to list. Click Save Changes to apply.");
    };

    const removeCarouselImage = (index: number) => {
        const updatedImages = carouselImages.filter((_, i) => i !== index);
        setCarouselImages(updatedImages);
        updateContent('carousel_images', JSON.stringify(updatedImages));
    };



    const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
        { id: 'hero', label: 'Hero', icon: <Layout size={18} /> },
        { id: 'carousel', label: 'Carousel', icon: <Film size={18} /> },
        { id: 'legacy', label: 'Legacy', icon: <BookOpen size={18} /> },
        { id: 'testimonial', label: 'Testimonial', icon: <Quote size={18} /> },
    ];

    const InputField = ({ label, fieldKey, placeholder, multiline = false, type = "text" }: { label: string; fieldKey: string; placeholder: string; multiline?: boolean; type?: string }) => {
        // Helper to insert text at cursor position
        const insertText = (textToInsert: string) => {
            const input = document.getElementById(`input-${fieldKey}`) as HTMLInputElement | HTMLTextAreaElement;
            if (!input) {
                // Fallback if ref/id not found (unlikely), just append
                updateContent(fieldKey, (content[fieldKey] || '') + textToInsert);
                return;
            }

            const start = input.selectionStart || 0;
            const end = input.selectionEnd || 0;
            const currentVal = content[fieldKey] || '';

            const newVal = currentVal.substring(0, start) + textToInsert + currentVal.substring(end);

            updateContent(fieldKey, newVal);

            // Restore focus and cursor position after React rerender (using timeout)
            setTimeout(() => {
                input.focus();
                input.setSelectionRange(start + textToInsert.length, start + textToInsert.length);
            }, 0);
        };

        return (
            <div>
                <div className="flex justify-between items-end mb-1">
                    <label className="block text-sm font-medium text-gray-700">{label}</label>
                    <div className="flex gap-1">
                        <button
                            onClick={() => insertText('**bold**')}
                            className="px-2 py-0.5 text-xs bg-gray-100 hover:bg-gray-200 border rounded font-bold text-gray-700"
                            title="Bold"
                        >
                            B
                        </button>
                        <button
                            onClick={() => insertText('_italic_')}
                            className="px-2 py-0.5 text-xs bg-gray-100 hover:bg-gray-200 border rounded italic text-gray-700 font-serif"
                            title="Italic"
                        >
                            I
                        </button>
                        <button
                            onClick={() => insertText('\\n')}
                            className="px-2 py-0.5 text-xs bg-gray-100 hover:bg-gray-200 border rounded text-gray-700"
                            title="New Line"
                        >
                            ↵
                        </button>
                    </div>
                </div>
                {multiline ? (
                    <textarea
                        id={`input-${fieldKey}`}
                        className="w-full p-2 border rounded-md text-gray-900 font-mono text-sm"
                        rows={3}
                        value={content[fieldKey] || ''}
                        onChange={e => updateContent(fieldKey, e.target.value)}
                        placeholder={placeholder}
                    />
                ) : (
                    <input
                        id={`input-${fieldKey}`}
                        type={type}
                        className="w-full p-2 border rounded-md text-gray-900 font-mono text-sm"
                        value={content[fieldKey] || ''}
                        onChange={e => updateContent(fieldKey, e.target.value)}
                        placeholder={placeholder}
                    />
                )}
            </div>
        );
    };

    const SaveButton = ({ onClick }: { onClick: () => void }) => (
        <button
            onClick={onClick}
            disabled={isSaving}
            className="flex items-center gap-2 bg-[#556B2F] text-[#F5F5DC] px-4 py-2 rounded-md hover:bg-[#3E4F22] disabled:bg-[#556B2F]/50"
        >
            <Save size={18} /> {isSaving ? 'Saving...' : 'Save Changes'}
        </button>
    );

    return (
        <div className="min-h-screen bg-[#F5F5DC] font-sans">
            <AdminNav onLogout={onLogout} />

            <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                <h1 className="text-2xl font-bold text-[#556B2F] mb-6">Content Management</h1>

                {/* Tabs */}
                <div className="flex flex-wrap gap-2 border-b border-[#556B2F]/20 mb-6">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`pb-2 px-3 flex items-center gap-2 ${activeTab === tab.id ? 'border-b-2 border-[#556B2F] text-[#556B2F]' : 'text-[#556B2F]/60 hover:text-[#556B2F]'}`}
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

                        <div className="space-y-4 border-b pb-4">
                            <h3 className="font-medium text-gray-700">Content</h3>
                            <InputField label="Badge Text" fieldKey="hero_badge" placeholder="e.g. 60th Anniversary" />
                            <InputField label="Headline" fieldKey="hero_headline" placeholder="e.g. 60 Years of St. Joseph's" />
                            <InputField label="Subheadline" fieldKey="hero_subheadline" placeholder="e.g. To commemorate our 60th milestone..." multiline />
                            <InputField label="CTA Button Label" fieldKey="hero_cta_label" placeholder="e.g. Share Your Memory" />
                        </div>

                        <div className="space-y-4 pt-2">
                            <div className="flex justify-between items-center">
                                <h3 className="font-medium text-gray-700">Positioning Adjustments (Pixels)</h3>
                                <button
                                    onClick={() => setShowPreview(true)}
                                    className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-800"
                                >
                                    <Maximize2 size={16} /> Open Live Preview
                                </button>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <InputField label="Badge X Offset" fieldKey="hero_badge_x" placeholder="0" />
                                <InputField label="Badge Y Offset" fieldKey="hero_badge_y" placeholder="0" />
                                <InputField label="Headline X Offset" fieldKey="hero_headline_x" placeholder="0" />
                                <InputField label="Headline Y Offset" fieldKey="hero_headline_y" placeholder="0" />
                            </div>
                            <p className="text-xs text-gray-500">
                                Use positive/negative numbers to move elements. X = Horizontal (Right/Left), Y = Vertical (Down/Up).
                            </p>
                        </div>

                        <SaveButton onClick={() => saveSection(heroKeys, 'Hero section')} />
                    </div>
                )}

                {/* Live Preview Modal */}
                {showPreview && (
                    <div className="fixed inset-0 z-50 bg-black/95 flex flex-col">
                        {/* Toolbar */}
                        <div className="flex items-center justify-between px-6 py-4 bg-gray-900 border-b border-gray-800">
                            <div className="flex items-center gap-4">
                                <h2 className="text-white font-medium mr-4">Live Preview</h2>

                                <div className="flex bg-gray-800 rounded-lg p-1">
                                    <button
                                        onClick={() => setPreviewDevice('desktop')}
                                        className={`p-2 rounded-md transition-colors ${previewDevice === 'desktop' ? 'bg-gray-600 text-white' : 'text-gray-400 hover:text-white'}`}
                                        title="Desktop View"
                                    >
                                        <Monitor size={20} />
                                    </button>
                                    <button
                                        onClick={() => setPreviewDevice('mobile')}
                                        className={`p-2 rounded-md transition-colors ${previewDevice === 'mobile' ? 'bg-gray-600 text-white' : 'text-gray-400 hover:text-white'}`}
                                        title="Mobile View"
                                    >
                                        <Smartphone size={20} />
                                    </button>
                                </div>

                                <button
                                    onClick={() => setShowGrid(!showGrid)}
                                    className={`p-2 rounded-md transition-colors ${showGrid ? 'bg-blue-900/50 text-blue-400 border border-blue-800' : 'bg-gray-800 text-gray-400 hover:text-white'}`}
                                    title="Toggle Alignment Grid"
                                >
                                    <Grid size={20} />
                                </button>
                            </div>

                            <div className="flex items-center gap-4">
                                <button
                                    onClick={() => {
                                        const suffix = previewDevice === 'mobile' ? '_mobile' : '';
                                        updateContent(`hero_badge_x${suffix}`, '0');
                                        updateContent(`hero_badge_y${suffix}`, '0');
                                        updateContent(`hero_headline_x${suffix}`, '0');
                                        updateContent(`hero_headline_y${suffix}`, '0');
                                        toast.info(`Reset ${previewDevice} positions`);
                                    }}
                                    className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white text-sm"
                                >
                                    <RotateCcw size={16} /> Reset Positions
                                </button>
                                <button
                                    onClick={() => setShowPreview(false)}
                                    className="p-2 rounded-full hover:bg-gray-800 text-gray-400 hover:text-white transition-colors"
                                >
                                    <X size={24} />
                                </button>
                            </div>
                        </div>

                        {/* Split View: Preview + Controls */}
                        <div className="flex-1 flex overflow-hidden">
                            {/* Preview Area */}
                            <div className="flex-1 overflow-auto bg-black flex items-center justify-center p-8 relative">
                                <div
                                    className={`relative transition-all duration-300 bg-white overflow-hidden shadow-2xl ${previewDevice === 'mobile'
                                        ? 'w-[375px] h-[812px] rounded-[40px] border-[12px] border-gray-800'
                                        : 'w-full h-full rounded-none'
                                        }`}
                                >
                                    {/* Grid Overlay */}
                                    {showGrid && (
                                        <div className="absolute inset-0 z-[100] pointer-events-none opacity-30">
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="w-px h-full bg-cyan-400 shadow-[0_0_2px_#22d3ee]"></div>
                                                <div className="h-px w-full bg-cyan-400 shadow-[0_0_2px_#22d3ee] absolute"></div>
                                            </div>
                                            <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(circle, #22d3ee 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
                                        </div>
                                    )}

                                    {/* Render HeroCTA in preview mode */}
                                    <HeroCTA
                                        previewMode={true}
                                        previewContent={content}
                                        forceMobile={previewDevice === 'mobile'}
                                        onElementChange={(key, value) => {
                                            updateContent(`hero_${key}`, value.toString());
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Styling Sidebar */}
                            <div className="w-80 bg-gray-900 border-l border-gray-800 p-6 overflow-y-auto space-y-8">
                                <div>
                                    <div className="flex items-center gap-2 text-white mb-4">
                                        <Type size={18} className="text-blue-400" />
                                        <h3 className="font-medium">Typography ({previewDevice})</h3>
                                    </div>

                                    <div className="space-y-6">
                                        {/* Headline Controls */}
                                        <div className="space-y-3">
                                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Headline</label>
                                            <InputField
                                                label="Font Size (px)"
                                                fieldKey={`hero_headline_size${previewDevice === 'mobile' ? '_mobile' : ''}`}
                                                placeholder={previewDevice === 'mobile' ? "48" : "96"}
                                                type="number"
                                            />
                                            <InputField
                                                label="Letter Spacing (px)"
                                                fieldKey={`hero_headline_spacing${previewDevice === 'mobile' ? '_mobile' : ''}`}
                                                placeholder="-2"
                                                type="number"
                                            />
                                        </div>

                                        <div className="h-px bg-gray-800" />

                                        {/* Badge Controls */}
                                        <div className="space-y-3">
                                            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Badge</label>
                                            <InputField
                                                label="Font Size (px)"
                                                fieldKey={`hero_badge_size${previewDevice === 'mobile' ? '_mobile' : ''}`}
                                                placeholder="14"
                                                type="number"
                                            />
                                            <InputField
                                                label="Letter Spacing (px)"
                                                fieldKey={`hero_badge_spacing${previewDevice === 'mobile' ? '_mobile' : ''}`}
                                                placeholder="2"
                                                type="number"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Carousel Editor */}
                {activeTab === 'carousel' && !isLoading && (
                    <div className="space-y-8">
                        <div className="bg-white p-6 rounded-xl shadow-sm max-w-2xl">
                            <h3 className="text-lg font-medium mb-4">Add Carousel Image</h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Upload Image...</label>
                                    <input
                                        id="carousel-upload"
                                        type="file"
                                        accept="image/*"
                                        onChange={handleFileUpload}
                                        className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-violet-50 file:text-violet-700 hover:file:bg-violet-100"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">...or use Image URL</label>
                                    <input
                                        type="text"
                                        placeholder="https://example.com/image.jpg"
                                        className="w-full border p-2 rounded text-gray-900"
                                        value={newCarouselUrl}
                                        onChange={(e) => setNewCarouselUrl(e.target.value)}
                                        disabled={!!fileToUpload}
                                    />
                                </div>
                            </div>
                            <button
                                onClick={handleAddCarouselImage}
                                disabled={uploading || (!fileToUpload && !newCarouselUrl)}
                                className={`mt-6 flex items-center gap-2 px-4 py-2 rounded-md text-white transition-colors ${uploading || (!fileToUpload && !newCarouselUrl) ? 'bg-slate-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'}`}
                            >
                                {uploading ? (
                                    <><div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div> Uploading...</>
                                ) : (
                                    <><Plus size={18} /> Add Image</>
                                )}
                            </button>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-sm">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-lg font-medium">Current Images ({carouselImages.length})</h3>
                                <SaveButton onClick={() => saveSection(carouselKeys, 'Carousel images')} />
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {carouselImages.map((src, index) => (
                                    <div key={index} className="relative group aspect-video bg-gray-100 rounded-lg overflow-hidden">
                                        <img src={src} alt={`Carousel ${index}`} className="w-full h-full object-cover" />
                                        <button
                                            onClick={() => removeCarouselImage(index)}
                                            className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                            title="Remove"
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                    </div>
                                ))}
                                {carouselImages.length === 0 && (
                                    <p className="col-span-full text-gray-500 text-center py-4">No images added.</p>
                                )}
                            </div>
                        </div>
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


            </main>
        </div>
    );
}
