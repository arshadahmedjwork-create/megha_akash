import { motion } from "framer-motion";
import ScrollReveal from "@/components/ui/motion/ScrollReveal";

const sister1Image = "/images/sister_showrilu.jpg";
const sister2Image = "/images/sister_rojamma.jpg";

const SisterCard = ({ image, name, delay }: { image: string; name: string; delay: number }) => (
    <div className="flex flex-col items-center text-center">
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay }}
            className="relative mb-6 group shrink-0"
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
        {/* Name */}
        <ScrollReveal delay={delay + 0.2}>
            <span className="block w-12 h-0.5 bg-primary/30 mx-auto mb-3" />
            <span className="font-display font-semibold text-lg text-primary tracking-wide block">
                {name}
            </span>
        </ScrollReveal>
    </div>
);

const SistersSection = () => {
    return (
        <section className="py-12 md:py-20 lg:py-32 bg-background relative overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-surface-muted to-transparent opacity-50" />

            <div className="container mx-auto px-4 md:px-6">
                <ScrollReveal>
                    <div className="text-center mb-12 md:mb-16 lg:mb-24">
                        <h2 className="font-display text-3xl md:text-5xl lg:text-6xl text-primary font-bold mb-4">
                            Our Stalwarts
                        </h2>
                        <div className="h-1.5 w-16 md:w-24 bg-[#3c4530] mx-auto rounded-full opacity-80" />
                    </div>
                </ScrollReveal>

                {/* Main Content: Image - Text - Image */}
                <div className="flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-16 max-w-6xl mx-auto">
                    {/* Left Sister */}
                    <SisterCard image={sister1Image} name="Y. Showrilu Reddy" delay={0.1} />

                    {/* Center Text */}
                    <ScrollReveal delay={0.3} className="max-w-xs text-center order-first lg:order-none mb-8 lg:mb-0">
                        <p className="font-serif text-2xl md:text-3xl lg:text-4xl text-primary/80 italic leading-relaxed">
                            "Humble beginnings to soaring heights"
                        </p>
                    </ScrollReveal>

                    {/* Right Sister */}
                    <SisterCard image={sister2Image} name="S.C. Rojamma" delay={0.5} />
                </div>

                {/* Footer Text */}
                <ScrollReveal delay={0.7}>
                    <div className="mt-16 md:mt-24 text-center max-w-4xl mx-auto">
                        <p className="font-display text-lg md:text-xl text-primary tracking-widest uppercase">
                            THE SISTER STALWARTS
                        </p>
                        <p className="font-serif text-lg md:text-xl text-primary/70 italic mt-2">
                            who stewarded the Founders' vision for over half a century
                        </p>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
};

export default SistersSection;
