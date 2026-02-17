import ScrollReveal from "@/components/ui/motion/ScrollReveal";

import PlaqueCard from "@/components/PlaqueCard";
import { Bell, Clock, Scale, Target } from "lucide-react";

const pillars = [
    {
        title: "Punctuality",
        description: "Time respected here becomes habit out there.",
        icon: <Bell className="w-6 h-6" strokeWidth={1.5} />,
    },
    {
        title: "Discipline",
        description: "Structure that shapes. Standards that stay.",
        icon: <Scale className="w-6 h-6" strokeWidth={1.5} />,
    },
    {
        title: "Competitiveness",
        description: "Trained to rise, not just to rank.",
        icon: <Target className="w-6 h-6" strokeWidth={1.5} />,
    },
];

const PillarsSection = () => {
    return (
        <section className="py-24 bg-surface-muted">
            <div className="container mx-auto px-4">
                <ScrollReveal>
                    <div className="text-center mb-16 max-w-3xl mx-auto">
                        <h2 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">
                            The Core Ethos
                        </h2>
                        <p className="text-xl text-text-secondary">
                            The foundation upon which every Josephite stands.
                        </p>
                    </div>
                </ScrollReveal>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
                    {pillars.map((pillar, index) => (
                        <ScrollReveal key={pillar.title} delay={index * 0.15} className="h-full">
                            <PlaqueCard {...pillar} index={index} />
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PillarsSection;
