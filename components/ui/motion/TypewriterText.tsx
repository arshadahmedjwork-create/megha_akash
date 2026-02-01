import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface TypewriterTextProps {
    text: string | string[];
    speed?: number; // ms per char
    cursor?: boolean;
    className?: string;
    delay?: number;
}

export function TypewriterText({
    text,
    speed = 50,
    cursor = true,
    className = "",
    delay = 0
}: TypewriterTextProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.5 });

    // Flatten text if array
    const textArray = Array.isArray(text) ? text : [text];

    // Container variants
    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: speed / 1000, delayChildren: delay }
        })
    };

    // Child variants
    const child = {
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100
            }
        },
        hidden: {
            opacity: 0,
            y: 5,
        }
    };

    return (
        <span className={className} ref={ref}>
            <motion.span
                variants={container}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="inline-block"
            >
                {textArray.map((line, lineIndex) => (
                    <span key={lineIndex} className="block">
                        {line.split("").map((char, index) => (
                            <motion.span variants={child} key={index}>
                                {char}
                            </motion.span>
                        ))}
                    </span>
                ))}
            </motion.span>
            {cursor && (
                <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                    className="inline-block w-[2px] h-[1em] bg-primary ml-1 align-middle"
                />
            )}
        </span>
    );
}
