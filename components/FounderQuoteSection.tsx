import { motion } from "framer-motion";
import ScrollReveal from "@/components/ui/motion/ScrollReveal";
import DecryptedText from "@/components/ui/motion/DecryptedText";
import { TypewriterText } from "@/components/ui/motion/TypewriterText";

const FounderQuoteSection = () => {
    return (
        <section className="py-12 lg:py-24 bg-background relative overflow-hidden">
            <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12">
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative flex justify-center lg:justify-end pr-0 lg:pr-12"
                    >
                        <div className="relative w-full max-w-[280px] md:max-w-sm aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-4 border-[#E6DBC9]/50 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                            <img
                                src="/images/founder.jpg"
                                alt="M.A.P Swamikannu Pillai"
                                className="w-full h-full object-cover bg-slate-200"
                            />
                            {/* Overlay for depth */}
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent"></div>
                        </div>
                        {/* Decorative background element */}
                        <div className="absolute -z-10 w-64 h-64 md:w-80 md:h-80 bg-accent/20 rounded-full blur-3xl -bottom-10 -right-10 md:-bottom-12 md:-right-12"></div>
                    </motion.div>

                    {/* Content Side */}
                    <div className="space-y-6 md:space-y-8 text-center lg:text-left pl-0 lg:pl-4">
                        <div>
                            <ScrollReveal>
                                <h3 className="font-display text-4xl md:text-5xl lg:text-6xl text-primary font-bold mb-3 md:mb-4">
                                    Founder's Note
                                </h3>
                                <div className="h-1.5 md:h-2 w-24 md:w-32 bg-[#556B2F] mx-auto lg:mx-0 rounded-full opacity-80" />
                            </ScrollReveal>
                        </div>

                        <ScrollReveal delay={0.2}>
                            {/* Quote Card in Rich Cream */}
                            <blockquote className="relative bg-[#F2E8D5] p-6 md:p-10 rounded-xl shadow-md border-l-4 border-[#556B2F]">
                                <div className="font-serif text-2xl md:text-3xl lg:text-4xl text-primary/90 leading-relaxed italic">
                                    <TypewriterText
                                        text={['"Age made me older.', 'Learning kept me younger."']}
                                        speed={70}
                                        delay={0.2}
                                        cursor={true}
                                        className="inline"
                                    />
                                </div>
                                <footer className="mt-4 md:mt-6 font-display font-semibold text-lg md:text-xl text-primary opacity-80 flex items-center justify-center lg:justify-start gap-2 md:gap-3">
                                    <span className="h-0.5 w-8 md:w-10 bg-primary/40"></span>
                                    <DecryptedText
                                        text="M.A.P Swamikannu Pillai, Founder"
                                        speed={60}
                                        maxIterations={12}
                                        animateOn="view"
                                        revealDirection="start"
                                        sequential={true}
                                    />
                                </footer>
                            </blockquote>
                        </ScrollReveal>

                        <ScrollReveal delay={0.4}>
                            <div className="space-y-4 md:space-y-6 text-lg md:text-xl text-text-secondary leading-relaxed max-w-2xl mx-auto lg:mx-0 font-sans">
                                <p>
                                    In 1965, a vision took root in Kurnool — a vision of education
                                    that transcends textbooks and transforms character. For nearly
                                    six decades, St. Joseph's has been shaping minds, building
                                    discipline, and nurturing leaders.
                                </p>
                                <p>
                                    Every corridor, every classroom, every moment spent on this
                                    campus carries the weight of legacy and the promise of potential.
                                </p>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FounderQuoteSection;
