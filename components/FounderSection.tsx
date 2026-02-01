import { motion } from "framer-motion";
import { chapterGateVariants } from "@/lib/monasticMotion";

const FounderSection = () => {
    return (
        <section className="py-24 bg-background relative overflow-hidden">
            <div className="container mx-auto px-4">
                <motion.div
                    className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto"
                    variants={chapterGateVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {/* Image Column */}
                    <div className="relative order-2 lg:order-1 flex justify-center lg:justify-end">
                        <div className="relative w-64 h-80 md:w-80 md:h-96 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/50 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                            <img
                                src="/images/founder.jpg"
                                alt="M.A.P Swamikannu Pillai"
                                className="w-full h-full object-cover bg-slate-200"
                            />
                            {/* Overlay for depth */}
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent"></div>
                        </div>
                        {/* Decorative background element */}
                        <div className="absolute -z-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl -bottom-10 -right-10"></div>
                    </div>

                    {/* Content Column */}
                    <div className="space-y-8 order-1 lg:order-2 text-center lg:text-left">
                        <div>
                            <h3 className="font-display text-4xl lg:text-5xl text-primary font-bold mb-3">
                                A Founder's Note
                            </h3>
                            <div className="h-1.5 w-24 bg-[#556B2F] mx-auto lg:mx-0 rounded-full opacity-80" />
                        </div>

                        <blockquote className="relative bg-white/50 p-6 rounded-xl shadow-sm border-l-4 border-[#556B2F]">
                            <p className="font-serif text-2xl md:text-3xl text-primary/90 leading-relaxed italic">
                                "Age made me older.
                                <br />
                                Learning kept me younger."
                            </p>
                            <footer className="mt-4 font-display font-semibold text-lg text-primary opacity-80 flex items-center justify-center lg:justify-start gap-2">
                                <span className="h-0.5 w-8 bg-primary/40"></span>
                                M.A.P Swamikannu Pillai
                            </footer>
                        </blockquote>

                        <div className="space-y-4 text-lg text-text-secondary leading-relaxed max-w-xl mx-auto lg:mx-0">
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
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default FounderSection;
