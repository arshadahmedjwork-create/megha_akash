import { motion } from "framer-motion";
import { motionTokens } from "@/lib/motion-tokens";

interface TrueFocusProps {
    children: React.ReactNode;
    delay?: number;
    className?: string;
}

export function TrueFocus({ children, delay = 0, className = "" }: TrueFocusProps) {
    return (
        <motion.div
            initial={{ filter: "blur(8px)", opacity: 0 }}
            whileInView={{ filter: "blur(0px)", opacity: 1 }}
            viewport={{ once: true }}
            transition={{
                duration: motionTokens.duration.section,
                ease: motionTokens.easing.enter,
                delay: delay,
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
