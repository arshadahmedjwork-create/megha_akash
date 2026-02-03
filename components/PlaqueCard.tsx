import React from 'react';
import { motion } from "framer-motion";


interface PlaqueProps {
    title: string;
    description: string;
    index: number;
    icon: React.ReactNode;
}

const PlaqueCard = ({ title, description, index, icon }: PlaqueProps) => {
    return (
        <div className="h-full p-8 group relative bg-background border border-primary/30 rounded-xl shadow-lg -translate-y-1">
            {/* Minimalist Decoration */}
            <div className="absolute top-4 left-4 w-2 h-2 border-t border-l border-primary/50" />
            <div className="absolute bottom-4 right-4 w-2 h-2 border-b border-r border-primary/50" />

            <div className="flex flex-col h-full justify-center text-center items-center relative z-10">
                {/* Icon Container */}
                <div className="mb-6 w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary scale-110">
                    {icon}
                </div>

                <h3 className="font-serif text-3xl text-primary/80 mb-4">
                    {title}
                </h3>
                <div className="w-8 h-px bg-sandstone/50 mx-auto mb-6" />
                <p className="text-text-secondary font-light leading-relaxed text-lg">
                    {description}
                </p>
            </div>
        </div>
    );
};

export default PlaqueCard;
