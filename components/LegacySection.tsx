import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { BookOpen, Heart, Users } from "lucide-react";
import { content as staticContent } from "@/data/content";
import { SectionBlock } from "@/components/SectionBlock";
import { SectionTitle } from "@/components/SectionTitle";
import { PillarCard } from "@/components/PillarCard";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { staggerContainer } from "@/lib/motionPresets";
import { contentService } from "@/services/contentService";
import { FormattedText } from "@/components/FormattedText";

const icons = [
  <BookOpen className="w-5 h-5 text-primary" />,
  <Heart className="w-5 h-5 text-primary" />,
  <Users className="w-5 h-5 text-primary" />,
];

export function LegacySection() {
  const reducedMotion = useReducedMotion();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const [content, setContent] = useState({
    titleLead: staticContent.legacy.title.lead,
    titleTyped: staticContent.legacy.title.typed,
    intro: staticContent.legacy.intro,
    pillars: staticContent.legacy.pillars,
  });

  useEffect(() => {
    contentService.getSiteContent([
      'legacy_title_lead', 'legacy_title_typed', 'legacy_intro',
      'pillar_1_title', 'pillar_1_desc',
      'pillar_2_title', 'pillar_2_desc',
      'pillar_3_title', 'pillar_3_desc'
    ]).then(data => {
      const map: Record<string, string> = {};
      data.forEach(item => map[item.key] = item.value);

      setContent(prev => ({
        titleLead: map.legacy_title_lead || prev.titleLead,
        titleTyped: map.legacy_title_typed || prev.titleTyped,
        intro: map.legacy_intro || prev.intro,
        pillars: [
          {
            title: map.pillar_1_title || prev.pillars[0].title,
            description: map.pillar_1_desc || prev.pillars[0].description,
          },
          {
            title: map.pillar_2_title || prev.pillars[1].title,
            description: map.pillar_2_desc || prev.pillars[1].description,
          },
          {
            title: map.pillar_3_title || prev.pillars[2].title,
            description: map.pillar_3_desc || prev.pillars[2].description,
          },
        ],
      }));
    }).catch(console.error);
  }, []);

  return (
    <SectionBlock variant="white" id="legacy">
      <motion.div
        ref={ref}
        variants={staggerContainer}
        initial={reducedMotion ? {} : "hidden"}
        animate={isInView ? "visible" : "hidden"}
        className="text-center"
      >
        {/* Section Title with typewriter */}
        <div className="max-w-lg mx-auto mb-6">
          <SectionTitle lead={content.titleLead} typed={content.titleTyped} />
        </div>

        {/* Intro text */}
        <div className="text-text-secondary max-w-md mx-auto mb-12">
          <FormattedText text={content.intro} as="p" />
        </div>

        {/* Pillar Cards Grid */}
        <motion.div
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {content.pillars.map((pillar, index) => (
            <PillarCard
              key={pillar.title}
              title={pillar.title}
              description={pillar.description}
              icon={icons[index]}
            />
          ))}
        </motion.div>
      </motion.div>
    </SectionBlock>
  );
}

