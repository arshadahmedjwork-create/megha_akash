
import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { contentService } from '@/services/contentService';
import { GalleryItem } from '@/types';

export function DynamicGallery() {
    const [items, setItems] = useState<GalleryItem[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        contentService.getGalleryItems(true) // Ensure visible only
            .then(setItems)
            .catch(console.error);
    }, []);

    if (items.length === 0) return null;

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % items.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
    };

    // For visible items
    const visibleItems = items.filter(i => i.is_visible);
    if (visibleItems.length === 0) return null;

    return (
        <section className="py-24 bg-background border-t border-sandstone/10">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="font-display text-sm tracking-[0.2em] text-authority uppercase mb-3 block">
                        Visual Archive
                    </span>
                    <h2 className="text-4xl font-serif text-primary">
                        A Legacy in Pictures
                    </h2>
                </div>

                <div className="relative max-w-4xl mx-auto">
                    {/* Artifact Viewer Frame */}
                    <div className="overflow-hidden rounded-sm aspect-[4/3] md:aspect-[16/9] bg-surface-mist relative shadow-2xl border-4 border-white/50 ring-1 ring-sandstone/20">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentIndex}
                                initial={{ opacity: 0, scale: 1.02 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.8, ease: "easeInOut" }}
                                className="absolute inset-0"
                            >
                                <img
                                    src={visibleItems[currentIndex].image_url}
                                    alt={visibleItems[currentIndex].caption || "Archive Image"}
                                    className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-1000"
                                />
                                {visibleItems[currentIndex].caption && (
                                    <div className="absolute bottom-8 left-0 right-0 text-center">
                                        <span className="inline-block px-6 py-3 bg-white/90 backdrop-blur-md text-primary font-serif italic text-lg shadow-sm border border-sandstone/20">
                                            {visibleItems[currentIndex].caption}
                                        </span>
                                    </div>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Minimal Controls */}
                    <div className="flex justify-center mt-12 gap-8 items-center">
                        <button
                            onClick={prevSlide}
                            className="p-3 text-primary/40 hover:text-primary transition-colors focus:outline-none"
                            aria-label="Previous artifact"
                        >
                            <ChevronLeft size={32} strokeWidth={1} />
                        </button>

                        <span className="font-display text-xs tracking-[0.2em] text-authority uppercase">
                            {currentIndex + 1} / {visibleItems.length}
                        </span>

                        <button
                            onClick={nextSlide}
                            className="p-3 text-primary/40 hover:text-primary transition-colors focus:outline-none"
                            aria-label="Next artifact"
                        >
                            <ChevronRight size={32} strokeWidth={1} />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
