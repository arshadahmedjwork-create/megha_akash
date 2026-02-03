import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { motion } from "framer-motion";
import authorBg from "@/assets/author-bg.jpg";
import { PenTool } from "lucide-react";
import { chapterGateVariants } from "@/lib/monasticMotion";

const AuthorsNoteSeal = () => {
    return (
        <section className="py-12 bg-background flex justify-center">
            <Dialog>
                <DialogTrigger asChild>
                    <motion.button
                        variants={chapterGateVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="fixed bottom-8 right-8 z-50 group flex items-center justify-center p-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl hover:bg-white/20"
                    >
                        {/* The Knob */}
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#8A9A73] to-[#6B7C57] flex items-center justify-center shadow-inner ring-4 ring-white/10 group-hover:ring-white/30 transition-all">
                            <PenTool className="w-5 h-5 text-white/90 drop-shadow-sm" />
                        </div>
                    </motion.button>
                </DialogTrigger>

                <DialogContent className="max-w-4xl p-0 overflow-hidden bg-mist border-sandstone/30">
                    <div className="flex flex-col md:flex-row h-[500px]">
                        {/* Visual Side - Author Image */}
                        <div className="relative md:w-2/5 h-64 md:h-full overflow-hidden">
                            <div className="absolute inset-0 bg-primary/20 mix-blend-multiply z-10" />
                            <img
                                src={authorBg}
                                alt="Shubhra Krishan"
                                className="w-full h-full object-cover object-center"
                            />
                        </div>

                        {/* Content Side */}
                        <div className="p-8 md:p-10 flex-1 flex flex-col justify-center items-center text-center bg-mist">
                            <h3 className="font-serif text-2xl md:text-3xl text-primary mb-6">
                                Author's Note
                            </h3>

                            <div className="space-y-4 text-body text-muted-foreground leading-relaxed text-sm md:text-base">
                                <p>
                                    I am <strong className="text-primary font-medium">Shubhra Krishan</strong>, an author and journalist, chronicling the <span className="uppercase tracking-widest text-primary text-xs font-bold">Sixty</span> – year legacy of St. Joseph’s.
                                </p>
                                <p>
                                    Beyond history, this book captures the spirit—friendships, values, and moments that shaped generations. I invite you to share your cherished memories and reflections; your stories will breathe life into this tribute and inspire those who follow.
                                </p>
                                <p className="font-serif italic text-primary pt-2">
                                    Thank you for being part of this incredible journey.
                                </p>
                            </div>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </section>
    );
};

export default AuthorsNoteSeal;
