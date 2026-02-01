import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { motionTokens } from "@/lib/motion-tokens";

interface ScrollRevealProps {
    children: React.ReactNode;
    className?: string;
    delay?: number; // In seconds
    staggerChildren?: number;
    threshold?: number;
}

export default function ScrollReveal({
    children,
    className = "",
    delay = 0,
    staggerChildren = 0,
    threshold = 0.2
}: ScrollRevealProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: threshold });

    const variants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: motionTokens.duration.section,
                ease: motionTokens.easing.enter,
                delay: delay,
                staggerChildren: staggerChildren
            }
        }
    };

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={variants}
            className={className}
        >
            {children}
        </motion.div>
    );
}
