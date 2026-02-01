export const motionTokens = {
    duration: {
        micro: 0.3, // 300ms (within 240-420ms range)
        medium: 0.5,
        section: 0.8, // 800ms (within 600-900ms range)
        slow: 1.2,
    },
    easing: {
        enter: [0.22, 1, 0.36, 1], // ease-out (custom cubic-bezier)
        hover: [0.4, 0, 0.2, 1], // ease-in-out
        loop: "linear",
    },
    stagger: {
        none: 0,
        fast: 0.06, // 60ms
        medium: 0.12, // 120ms
        slow: 0.2,
    },
    blur: {
        none: "0px",
        sm: "4px",
        md: "8px",
        lg: "12px",
    }
} as const;

export const springConfig = {
    stiff: { stiffness: 150, damping: 25 },
    soft: { stiffness: 100, damping: 30 },
};
