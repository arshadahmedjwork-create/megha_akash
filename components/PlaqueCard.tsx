import React from 'react';
import { motion } from "framer-motion";
import { SpotlightCard } from "@/components/ui/motion/SpotlightCard";
import { TiltedCard } from "@/components/ui/motion/TiltedCard";

interface PlaqueProps {
    title: string;
    description: string;
    index: number;
    icon: React.ReactNode;
}

const PlaqueCard = ({ title, description, index, icon }: PlaqueProps) => {
    return (
        <TiltedCard className="h-full" maxTilt={3}>
            <SpotlightCard className="h-full p-8 group relative bg-background border border-sandstone/30 hover:border-primary/30 transition-colors duration-500 rounded-xl shadow-sm hover:shadow-md">
                {/* Minimalist Decoration */}
                <div className="absolute top-4 left-4 w-2 h-2 border-t border-l border-primary/20 group-hover:border-primary/50 transition-colors" />
                <div className="absolute bottom-4 right-4 w-2 h-2 border-b border-r border-primary/20 group-hover:border-primary/50 transition-colors" />

                <div className="flex flex-col h-full justify-center text-center items-center relative z-10">
                    {/* Icon Container */}
                    <div className="mb-6 w-14 h-14 rounded-full bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary/10 group-hover:scale-110 transition-all duration-300">
                        {icon}
                    </div>

                    <h3 className="font-serif text-3xl text-primary mb-4 group-hover:text-primary/80 transition-colors">
                        {title}
                    </h3>
                    <div className="w-8 h-px bg-sandstone/50 mx-auto mb-6" />
                    <p className="text-text-secondary font-light leading-relaxed text-lg">
                        {description}
                    </p>
                </div>
            </SpotlightCard>
        </TiltedCard>
    );
};

export default PlaqueCard;
