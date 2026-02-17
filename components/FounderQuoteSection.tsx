import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/ui/motion/ScrollReveal";
import founderThivy from "@/assets/founder-thivy.jpg";
import founderSwamikannu from "@/assets/founder-swamikannu.jpg";

// Reusable Founder Component
const FounderCard = ({ image, quote, name, delay }: { image: string, quote: string, name: string, delay: number }) => (
    <div className="flex flex-col items-center text-center h-full">
        {/* Image */}
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay }}
            className="relative mb-8 group shrink-0"
        >
            <div className="w-64 h-80 md:w-72 md:h-96 rounded-xl overflow-hidden shadow-xl border-4 border-[#E6DBC9]/50 relative z-10">
                {/* Sepia/Classic Filter Overlay */}
                <div className="absolute inset-0 bg-[#3c4530]/10 mix-blend-overlay z-20 pointer-events-none" />
                <img
                    src={image}
                    alt={name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
            </div>
            {/* Soft Shadow/Glow behind */}
            <div className="absolute -inset-4 bg-primary/5 rounded-full blur-2xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </motion.div>

        {/* Quote & Name */}
        <ScrollReveal delay={delay + 0.2} className="flex-1 flex flex-col w-full">
            <blockquote className="flex-1 flex flex-col h-full max-w-md mx-auto">
                <div className="flex-1 flex items-start justify-center min-h-[6rem] mb-4">
                    <p className="font-serif text-xl md:text-2xl text-primary/90 italic leading-relaxed relative px-4 inline-block">
                        <span className="text-4xl text-primary/20 absolute -top-2 left-0">“</span>
                        {quote}
                        <span className="text-4xl text-primary/20 absolute -top-2 right-0">”</span>
                    </p>
                </div>
                <cite className="not-italic mt-auto">
                    <span className="block w-12 h-0.5 bg-primary/30 mx-auto mb-3" />
                    <span className="font-display font-semibold text-lg text-primary tracking-wide block">
                        {name}
                    </span>
                    <span className="block text-xs text-primary/60 uppercase tracking-widest mt-1">Founder</span>
                </cite>
            </blockquote>
        </ScrollReveal>
    </div>
);

const FounderQuoteSection = () => {
    const [content, setContent] = useState({
        title: "Founders' Note",
        founder1Name: "M.A.P Swamikannu Pillai",
        founder1Quote: "Age made me older. Learning kept me younger.",
        founder2Name: "Dr. Francesca Thivy",
        founder2Quote: "Age is arithmetic. Learning is alchemy.",
        sharedText: "As the institution commemorates its 60th year, a book is underway to honour the legacy bequeathed by the late Diwan Bahadur Louis Dominic Swamikannu Pillai, a visionary polymath and philanthropist whose ideals inspired his children to found St. Joseph's—the first English-medium school in Kurnool district."
    });

    useEffect(() => {
        import("@/services/contentService").then(({ contentService }) => {
            contentService.getSiteContent([
                'founder_note_title',
                'founder_1_name', 'founder_1_quote',
                'founder_2_name', 'founder_2_quote',
                // 'founder_shared_text' // Commented out to use hardcoded text
            ]).then(data => {
                const map: Record<string, string> = {};
                data.forEach(item => map[item.key] = item.value);

                setContent(prev => ({
                    title: map.founder_note_title || prev.title,
                    founder1Name: map.founder_1_name || prev.founder1Name,
                    founder1Quote: map.founder_1_quote || prev.founder1Quote,
                    founder2Name: map.founder_2_name || prev.founder2Name,
                    founder2Quote: map.founder_2_quote || prev.founder2Quote,
                    sharedText: prev.sharedText, // Use local state
                }));
            }).catch(console.error);
        });
    }, []);

    return (
        <section className="py-12 md:py-20 lg:py-32 bg-background relative overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-surface-muted to-transparent opacity-50" />

            <div className="container mx-auto px-4 md:px-6">
                <ScrollReveal>
                    <div className="text-center mb-12 md:mb-16 lg:mb-24">
                        <h2 className="font-display text-3xl md:text-5xl lg:text-6xl text-primary font-bold mb-4">
                            {content.title}
                        </h2>
                        <div className="h-1.5 w-16 md:w-24 bg-[#3c4530] mx-auto rounded-full opacity-80" />
                    </div>
                </ScrollReveal>

                <div className="grid lg:grid-cols-2 gap-10 lg:gap-8 max-w-6xl mx-auto">
                    <FounderCard
                        image={founderSwamikannu}
                        quote={content.founder1Quote}
                        name={content.founder1Name}
                        delay={0.1}
                    />
                    <FounderCard
                        image={founderThivy}
                        quote={content.founder2Quote}
                        name={content.founder2Name}
                        delay={0.3}
                    />
                </div>

                {/* Shared philosophy text */}
                <ScrollReveal delay={0.5}>
                    <div className="mt-12 md:mt-20 text-center max-w-3xl mx-auto">
                        <p className="text-base md:text-lg text-text-secondary leading-relaxed font-light italic">
                            {content.sharedText}
                        </p>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
};

export default FounderQuoteSection;
