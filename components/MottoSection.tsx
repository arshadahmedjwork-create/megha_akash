import { motion } from "framer-motion";
import ScrollReveal from "@/components/ui/motion/ScrollReveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const MottoSection = () => {
    const reducedMotion = useReducedMotion();

    return (
        <section className="py-24 bg-background relative overflow-hidden group">
            <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent pointer-events-none" />
            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center max-w-3xl mx-auto flex flex-col items-center">
                    {/* Motto with Auto Text Pressure */}
                    <ScrollReveal delay={0} className="mb-8">
                        <motion.h2
                            initial={{ scale: 1 }}
                            whileInView={!reducedMotion ? {
                                scale: [1, 1.02, 1],
                            } : undefined}
                            transition={{
                                duration: 0.4,
                                times: [0, 0.5, 1],
                                ease: "easeOut"
                            }}
                            viewport={{ once: true }}
                            className="font-display text-5xl md:text-7xl font-bold tracking-wide inline-block bg-gradient-to-r from-[#3A4630] via-[#5F6F52] to-[#3A4630] bg-clip-text text-transparent py-2"
                        >
                            &ldquo;AGE QUOD AGIS&rdquo;
                        </motion.h2>
                    </ScrollReveal>

                    {/* Divider */}
                    <ScrollReveal delay={0.06} className="mb-8">
                        <div className="h-0.5 w-24 bg-primary mx-auto" />
                    </ScrollReveal>

                    {/* Subtitle */}
                    <ScrollReveal delay={0.12}>
                        <p className="font-serif text-2xl md:text-3xl text-text-secondary italic">
                            &ldquo;Whatever you do, do it well.&rdquo;
                        </p>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
};

export default MottoSection;
