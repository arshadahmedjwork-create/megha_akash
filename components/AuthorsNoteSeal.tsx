import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { motion, AnimatePresence } from "framer-motion";
import authorBg from "@/assets/author-bg.jpg";
import { PenTool } from "lucide-react";
import { chapterGateVariants } from "@/lib/monasticMotion";
import { TypewriterText } from "@/components/ui/motion/TypewriterText";

// Helper to strip HTML tags for the typewriter effect
const stripHtml = (html: string) => {
    const tmp = document.createElement("DIV");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
};

const AuthorsNoteSeal = () => {
    const [content, setContent] = useState({
        title: "Author's Note",
        authorName: "Shubhra Krishan",
        // Default content as plain text for the animation transparency
        noteP1: "I am Shubhra Krishan, an author and journalist, chronicling the Sixty-year legacy of St. Joseph’s.",
        noteP2: "Beyond history, this book captures the spirit—friendships, values, and moments that shaped generations. I invite you to share your cherished memories and reflections; your stories will breathe life into this tribute and inspire those who follow.",
        closing: "Thank you for being part of this incredible journey."
    });

    const [isOpen, setIsOpen] = useState(false);
    const [showSignOff, setShowSignOff] = useState(false);

    useEffect(() => {
        import("@/services/contentService").then(({ contentService }) => {
            contentService.getSiteContent([
                'author_note_title',
                'author_name',
                'author_note_p1', 'author_note_p2', 'author_note_closing'
            ]).then(data => {
                const map: Record<string, string> = {};
                data.forEach(item => map[item.key] = item.value);

                setContent(prev => ({
                    title: map.author_note_title || prev.title,
                    authorName: map.author_name || prev.authorName,
                    // Strip HTML from CMS content to ensure clean typewriter animation
                    noteP1: stripHtml(map.author_note_p1 || prev.noteP1),
                    noteP2: stripHtml(map.author_note_p2 || prev.noteP2),
                    closing: map.author_note_closing || prev.closing,
                }));
            }).catch(console.error);
        });
    }, []);

    // Reset animation state when dialog opens
    const handleOpenChange = (open: boolean) => {
        setIsOpen(open);
        if (!open) {
            setShowSignOff(false);
        }
    };

    return (
        <section className="py-12 bg-background flex justify-center">
            <Dialog open={isOpen} onOpenChange={handleOpenChange}>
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

                <DialogContent className="max-w-4xl p-0 overflow-hidden bg-mist border-sandstone/30 shadow-2xl">
                    <div className="flex flex-col md:flex-row h-[600px] md:h-[500px]">
                        {/* Visual Side - Author Image */}
                        <div className="relative h-48 md:h-full md:w-2/5 shrink-0 overflow-hidden border-b md:border-b-0 md:border-r border-sandstone/20">
                            <div className="absolute inset-0 bg-primary/20 mix-blend-multiply z-10" />
                            <img
                                src={authorBg}
                                alt={content.authorName}
                                className="w-full h-full object-cover object-center"
                            />
                        </div>

                        {/* Content Side */}
                        <div className="flex-1 p-8 md:p-12 flex flex-col justify-center items-start text-left bg-mist overflow-y-auto">
                            {/* Title - Appears instantly/fades in */}
                            <motion.h3
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                className="font-serif text-2xl md:text-3xl text-primary mb-8 tracking-tight w-full text-center md:text-left"
                            >
                                {content.title}
                            </motion.h3>

                            {/* Body Text - Typewriter Effect */}
                            <div className="w-full font-serif text-base md:text-lg leading-[1.6] text-primary/90 tracking-tight space-y-4 min-h-[150px]">
                                {isOpen && (
                                    <TypewriterText
                                        text={[content.noteP1, content.noteP2]}
                                        speed={30}
                                        startDelay={800}
                                        onComplete={() => setShowSignOff(true)}
                                    />
                                )}
                            </div>

                            {/* Sign-off - Fades in after typing */}
                            <div className="mt-8 w-full text-left">
                                <AnimatePresence>
                                    {showSignOff && (
                                        <motion.p
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 1.5, ease: "easeOut" }}
                                            className="font-serif italic text-primary/80 text-base md:text-lg"
                                        >
                                            {content.closing}
                                        </motion.p>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </section>
    );
};

export default AuthorsNoteSeal;
