import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface DecryptedTextProps {
    text: string;
    speed?: number;
    maxIterations?: number;
    sequential?: boolean;
    revealDirection?: "start" | "end" | "center";
    useOriginalCharsOnly?: boolean;
    className?: string;
    parentClassName?: string;
    animateOn?: "view" | "hover";
    characters?: string;
}

export default function DecryptedText({
    text,
    speed = 50,
    maxIterations = 10,
    sequential = false,
    revealDirection = "start",
    useOriginalCharsOnly = false,
    className = "",
    parentClassName = "",
    animateOn = "hover",
    characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+",
}: DecryptedTextProps) {
    const [displayText, setDisplayText] = useState(text);
    const [isHovering, setIsHovering] = useState(false);
    const [isScrambling, setIsScrambling] = useState(false);
    const [revealedIndices, setRevealedIndices] = useState(new Set<number>()); // To track revealed indices
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    // Get the character set based on inputs
    const availableChars = useOriginalCharsOnly
        ? Array.from(new Set(text.split(""))).join("")
        : characters;

    // Shuffle characters to get a random one
    const shuffleText = (originalText: string, currentRevealed: Set<number>) => {
        if (useOriginalCharsOnly) {
            const positions = originalText.split("").map((char, i) => ({
                char,
                isSpace: char === " ",
                index: i,
                isRevealed: currentRevealed.has(i),
            }));

            const nonSpaceChars = positions
                .filter((p) => !p.isSpace && !p.isRevealed)
                .map((p) => p.char);

            for (let i = nonSpaceChars.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [nonSpaceChars[i], nonSpaceChars[j]] = [
                    nonSpaceChars[j],
                    nonSpaceChars[i],
                ];
            }

            let charIndex = 0;
            return positions
                .map((p) => {
                    if (p.isSpace) return " ";
                    if (p.isRevealed) return originalText[p.index];
                    return nonSpaceChars[charIndex++];
                })
                .join("");
        } else {
            return originalText
                .split("")
                .map((char, i) => {
                    if (char === " ") return " ";
                    if (currentRevealed.has(i)) return originalText[i];
                    return availableChars[
                        Math.floor(Math.random() * availableChars.length)
                    ];
                })
                .join("");
        }
    };

    const containerRef = useRef(null);
    const inView = useInView(containerRef); // Hook to detect if component is in view

    // Logic for `sequential` reveal
    useEffect(() => {
        let interval: NodeJS.Timeout;
        let currentIteration = 0;

        const getNextIndex = (revealedSet: Set<number>) => {
            const textLength = text.length;
            switch (revealDirection) {
                case "start":
                    return revealedSet.size;
                case "end":
                    return textLength - 1 - revealedSet.size;
                case "center": {
                    const middle = Math.floor(textLength / 2);
                    const offset = Math.floor(revealedSet.size / 2);
                    const nextIndex =
                        revealedSet.size % 2 === 0
                            ? middle + offset
                            : middle - offset - 1;

                    if (nextIndex >= 0 && nextIndex < textLength && !revealedSet.has(nextIndex)) {
                        return nextIndex;
                    }

                    // Fallback to find the nearest unrevealed index
                    for (let i = 0; i < textLength; i++) {
                        if (!revealedSet.has(i)) return i;
                    }
                    return 0; // Everything is revealed
                }
                default:
                    return revealedSet.size;
            }
        };

        if (isHovering) {
            setIsScrambling(true);
            interval = setInterval(() => {
                setRevealedIndices((prevRevealed) => {
                    if (sequential) {
                        if (prevRevealed.size < text.length) {
                            const nextIndex = getNextIndex(prevRevealed);
                            const newRevealed = new Set(prevRevealed);
                            newRevealed.add(nextIndex);
                            setDisplayText(shuffleText(text, newRevealed));
                            return newRevealed;
                        } else {
                            clearInterval(interval);
                            setIsScrambling(false);
                            return prevRevealed;
                        }
                    } else {
                        setDisplayText(shuffleText(text, prevRevealed));
                        currentIteration++;
                        if (currentIteration >= maxIterations) {
                            clearInterval(interval);
                            setIsScrambling(false);
                            setDisplayText(text); // Ensure final text is correct
                        }
                        return prevRevealed;
                    }
                });
            }, speed);
        } else {
            setDisplayText(text);
            setRevealedIndices(new Set());
            setIsScrambling(false);
        }

        return () => {
            if (interval) clearInterval(interval);
        };
    }, [
        isHovering,
        text,
        speed,
        maxIterations,
        sequential,
        revealDirection,
        characters,
        useOriginalCharsOnly,
    ]);

    // sync hovering state with parent view or hover event
    useEffect(() => {
        if (animateOn === "view") {
            setIsHovering(inView);
        }
    }, [animateOn, inView]);

    return (
        <motion.span
            ref={containerRef}
            className={`inline-block whitespace-nowrap ${parentClassName}`}
            onMouseEnter={() => animateOn === "hover" && setIsHovering(true)}
            onMouseLeave={() => animateOn === "hover" && setIsHovering(false)}
        >
            <span className={className}>{displayText}</span>
        </motion.span>
    );
}
