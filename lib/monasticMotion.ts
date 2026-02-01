import { Variants, Transition } from "framer-motion";

// Monastic Timing: Slow, deliberate, easing like a heavy gate opening.
const DURATION = {
    slow: 0.8,
    chapter: 1.2,
    kenBurns: 20,
};

const EASING = {
    monastic: [0.22, 1, 0.36, 1], // Custom cubic-bezier
};

// 1. Chapter Gate: Used for whole sections entering the viewport.
export const chapterGateVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: DURATION.chapter,
            ease: EASING.monastic,
        },
    },
};

// 2. Earned CTA: Fades in late.
export const earnedCtaVariants: Variants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: DURATION.slow,
            ease: EASING.monastic,
            delay: 0.5, // Forced delay
        },
    },
};

// 3. Ken Burns: Subtle, extremely slow zoom.
export const kenBurnsVariants: Variants = {
    initial: { scale: 1 },
    animate: {
        scale: 1.05,
        transition: {
            duration: DURATION.kenBurns,
            ease: "linear",
            repeat: Infinity,
            repeatType: "reverse",
        },
    },
};

// 4. Plaque Reveal: For the pillars/plaques.
export const plaqueVariants: Variants = {
    hidden: { opacity: 0, scale: 0.98 },
    visible: (custom: number) => ({
        opacity: 1,
        scale: 1,
        transition: {
            delay: custom * 0.2, // Stagger index
            duration: DURATION.slow,
            ease: EASING.monastic,
        },
    }),
};

// Wrapper component helpers would go here if needed,
// but we'll stick to exporting variants for use in components.
