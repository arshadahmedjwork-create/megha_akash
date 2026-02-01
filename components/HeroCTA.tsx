import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import schoolBuilding from "@/assets/school-building.jpg";
import heroVideo from "@/assets/hero-video.mp4";
import { earnedCtaVariants } from "@/lib/monasticMotion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useEffect, useState } from "react";
import { contentService } from "@/services/contentService";
import { FormattedText } from "@/components/FormattedText";
import { TrueFocus } from "@/components/ui/motion/TrueFocus";
import { ElectricBorder } from "@/components/ui/motion/ElectricBorder";
import { motionTokens } from "@/lib/motion-tokens";

export function HeroCTA() {
  const reducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const y = useTransform(scrollY, [0, 300], [0, 100]); // Scroll Float Parallax

  const [content, setContent] = useState({
    badge: "60th Anniversary",
    headline: "60 Years of St. Joseph's",
    subheadline: "To commemorate our 60th milestone, we are releasing a heritage book to capture the history, memories, and stories of our incredible community. Your contribution is invaluable.",
    ctaLabel: "Share Your Memory"
  });

  useEffect(() => {
    contentService.getSiteContent(['hero_badge', 'hero_headline', 'hero_subheadline', 'hero_cta_label'])
      .then(data => {
        const updates: any = {};
        data.forEach(item => {
          if (item.key === 'hero_badge') updates.badge = item.value;
          if (item.key === 'hero_headline') updates.headline = item.value;
          if (item.key === 'hero_subheadline') updates.subheadline = item.value;
          if (item.key === 'hero_cta_label') updates.ctaLabel = item.value;
        });
        if (Object.keys(updates).length > 0) {
          setContent(prev => ({ ...prev, ...updates }));
        }
      })
      .catch(console.error);
  }, []);

  return (
    <section className="relative h-[85vh] overflow-hidden flex items-center justify-center">
      {/* Background with Video & Gradual Blur */}
      <div className="absolute inset-0 z-0">
        <motion.div style={{ y }} className="w-full h-full">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src={heroVideo} type="video/mp4" />
            <img src={schoolBuilding} alt="St. Joseph's School Building" className="w-full h-full object-cover" />
          </video>
        </motion.div>

        {/* Heritage Green Overlay & Gradual Blur */}
        <div className="absolute inset-0 bg-primary/80 mix-blend-multiply opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-50" />

        {/* Gradual Blur Animation */}
        {!reducedMotion && (
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{ backdropFilter: ["blur(0px)", "blur(2px)", "blur(0px)"] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear", repeatType: "mirror" }}
          />
        )}
      </div>

      {/* Content */}
      <motion.div
        style={{ opacity, y }} // Scroll Float
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: motionTokens.easing.enter }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 mb-8 mx-auto"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span className="text-sm font-medium tracking-widest uppercase">{content.badge}</span>
        </motion.div>

        {/* Headline with True Focus */}
        <TrueFocus delay={0.2} className="mb-8">
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white tracking-tight leading-tight">
            <FormattedText text={content.headline} />
          </h1>
        </TrueFocus>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto font-light leading-relaxed mb-12"
        >
          <FormattedText text={content.subheadline} as="p" />
        </motion.div>

        {/* Earned CTA with Electric Border */}
        <motion.div
          variants={earnedCtaVariants}
          initial="hidden"
          animate="visible"
          className="inline-block"
        >
          <ElectricBorder color="var(--accent)" className="rounded-full" radiusClass="rounded-full">
            <Link
              to="/alumni/submit"
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white text-primary font-serif italic text-lg rounded-full transition-all duration-500 hover:bg-mist hover:pr-10 overflow-hidden"
            >
              <span>{content.ctaLabel}</span>
            </Link>
          </ElectricBorder>
        </motion.div>
      </motion.div>
    </section>
  );
}
