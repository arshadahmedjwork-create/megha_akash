import ScrollReveal from "@/components/ui/ScrollReveal";
import TypewriterText from "@/components/ui/TypewriterText";
import { useInView } from "framer-motion";
import { useRef } from "react";

const TributeSection = () => {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

    return (
        <section ref={sectionRef} className="py-24 bg-surface-muted">
            <div className="container mx-auto px-4 text-center">
                <ScrollReveal>
                    <h2 className="font-display text-4xl md:text-5xl font-bold text-primary mb-4 min-h-[1.2em]">
                        {isInView && (
                            <TypewriterText
                                text="A Campus That Lives On"
                                speed={60}
                                delay={300}
                            />
                        )}
                    </h2>
                    <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-16">
                        A tribute to our alumni across the globe.
                    </p>
                </ScrollReveal>

                {/* Stats Grid */}
                <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
                    <ScrollReveal delay={0.1}>
                        <div className="text-center p-6 bg-surface rounded-xl shadow-sm border border-border/50">
                            <p className="font-display text-5xl font-bold text-primary mb-2">60</p>
                            <p className="text-sm uppercase tracking-widest text-text-secondary font-semibold">
                                Years of Legacy
                            </p>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={0.2}>
                        <div className="text-center p-6 bg-surface rounded-xl shadow-sm border border-border/50">
                            <p className="font-display text-5xl font-bold text-primary mb-2">25K+</p>
                            <p className="text-sm uppercase tracking-widest text-text-secondary font-semibold">
                                Alumni Worldwide
                            </p>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={0.3}>
                        <div className="text-center p-6 bg-surface rounded-xl shadow-sm border border-border/50">
                            <p className="font-display text-5xl font-bold text-primary mb-2">∞</p>
                            <p className="text-sm uppercase tracking-widest text-text-secondary font-semibold">
                                Memories Shared
                            </p>
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
};

export default TributeSection;
