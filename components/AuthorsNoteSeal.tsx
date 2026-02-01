import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { motion } from "framer-motion";
import penIcon from "@/assets/pen-icon.png";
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

                <DialogContent className="max-w-3xl p-0 overflow-hidden bg-mist border-sandstone/30">
                    <div className="flex flex-col md:flex-row">
                        {/* Visual Side */}
                        <div className="bg-sandstone/20 p-8 flex items-center justify-center md:w-1/3 relative overflow-hidden">
                            <div className="relative z-10 w-64 h-64">
                                <img
                                    src={penIcon}
                                    alt="Author's Pen"
                                    className="w-full h-full object-contain drop-shadow-md"
                                />
                            </div>
                        </div>

                        {/* Content Side */}
                        <div className="p-8 md:p-10 flex-1">
                            <h3 className="font-serif text-3xl text-primary mb-6">
                                Author's Note
                            </h3>

                            <div className="space-y-4 text-body text-muted-foreground leading-relaxed">
                                <p>
                                    I am <strong className="text-primary font-medium">Shubhra Krishan</strong> — an author and journalist, chronicling the legacy of St. Joseph's and its visionary founders.
                                </p>
                                <p>
                                    Beyond history, this book captures the spirit — friendships, values, and moments that shaped generations. I invite you to share your cherished memories and reflections; your stories will add life to this tribute and inspire those who follow.
                                </p>
                                <p className="font-serif italic text-primary pt-2">
                                    Thank you for being part of this journey.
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
