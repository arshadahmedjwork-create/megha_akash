import { motion } from "framer-motion";
import ScrollReveal from "@/components/ui/motion/ScrollReveal";
import founderThivy from "@/assets/founder-thivy.jpg";
import founderSwamikannu from "@/assets/founder-swamikannu.jpg";

// Reusable Founder Component
const FounderCard = ({ image, quote, name, delay }: { image: string, quote: string, name: string, delay: number }) => (
    <div className="flex flex-col items-center text-center">
        {/* Image */}
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay }}
            className="relative mb-8 group"
        >
            <div className="w-64 h-80 md:w-72 md:h-96 rounded-xl overflow-hidden shadow-xl border-4 border-[#E6DBC9]/50 relative z-10">
                {/* Sepia/Classic Filter Overlay */}
                <div className="absolute inset-0 bg-[#556B2F]/10 mix-blend-overlay z-20 pointer-events-none" />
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
        <ScrollReveal delay={delay + 0.2}>
            <blockquote className="max-w-md mx-auto">
                <p className="font-serif text-xl md:text-2xl text-primary/90 italic leading-relaxed mb-6 relative px-8">
                    <span className="text-4xl text-primary/20 absolute -top-2 left-0">“</span>
                    {quote}
                    <span className="text-4xl text-primary/20 absolute -top-2 right-0">”</span>
                </p>
                <cite className="not-italic">
                    <span className="block w-12 h-0.5 bg-primary/30 mx-auto mb-3" />
                    <span className="font-display font-semibold text-lg text-primary tracking-wide">
                        {name}
                    </span>
                    <span className="block text-xs text-primary/60 uppercase tracking-widest mt-1">Founder</span>
                </cite>
            </blockquote>
        </ScrollReveal>
    </div>
);

const FounderQuoteSection = () => {
    return (
        <section className="py-20 lg:py-32 bg-background relative overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-surface-muted to-transparent opacity-50" />

            <div className="container mx-auto px-6">
                <ScrollReveal>
                    <div className="text-center mb-16 lg:mb-24">
                        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-primary font-bold mb-4">
                            Founders' Note
                        </h2>
                        <div className="h-1.5 w-24 bg-[#556B2F] mx-auto rounded-full opacity-80" />
                    </div>
                </ScrollReveal>

                <div className="grid lg:grid-cols-2 gap-16 lg:gap-8 max-w-6xl mx-auto">
                    <FounderCard
                        image={founderSwamikannu}
                        quote="Age made me older. Learning kept me younger."
                        name="M.A.P Swamikannu Pillai"
                        delay={0.1}
                    />
                    <FounderCard
                        image={founderThivy}
                        quote="Age is arithmetic. Learning is alchemy."
                        name="Dr. Francesca Thivy"
                        delay={0.3}
                    />
                </div>

                {/* Shared philosophy text */}
                <ScrollReveal delay={0.5}>
                    <div className="mt-20 text-center max-w-3xl mx-auto">
                        <p className="text-lg text-text-secondary leading-relaxed font-light">
                            This is the journey of the late Diwan Bahadur Louis Dominic Swamikannu Pillai, a polymath and philanthropist whose life has inspired generations. Guided by his vision, his children, the late Dr. Francesca Thivy and the late M. A. P. Swamikannu Pillai,  founded St. Joseph’s, the first English-medium school in Kurnool district, in 1965 – an enduring legacy explored in a forthcoming book.
                        </p>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
};

export default FounderQuoteSection;
