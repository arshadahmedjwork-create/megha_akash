import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/motionPresets";
import campusImage from "@/assets/campus.jpg";
import { useEffect, useState } from "react";
import { contentService } from "@/services/contentService";

export function HeroCTA() {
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
    <section className="relative isolate overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 -z-30">
        <img
          src={campusImage}
          alt="St. Joseph's campus"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Blue brand tint overlay */}
      <div className="absolute inset-0 -z-20 bg-[hsl(220,75%,26%)]/60" />

      {/* Subtle gradient fade to anchor content */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-transparent to-black/20" />

      {/* Foreground content */}
      <motion.div
        className="mx-auto flex min-h-[72vh] max-w-6xl items-center justify-center px-5 py-16 sm:min-h-[78vh] sm:py-20"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <div className="w-full max-w-[640px] text-center">
          {/* Badge */}
          <motion.div
            className="mx-auto mb-4 w-fit"
            variants={fadeInUp}
          >
            <span className="inline-flex items-center rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold text-white/95 backdrop-blur-sm">
              {content.badge}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="font-display text-[32px] font-bold tracking-tight text-white sm:text-[44px] md:text-[56px] leading-[1.15]"
            variants={fadeInUp}
          >
            {content.headline}
          </motion.h1>

          {/* Divider */}
          <motion.div
            className="mx-auto my-5 h-px w-16 bg-white/30"
            variants={fadeInUp}
          />

          {/* Body */}
          <motion.p
            className="mx-auto max-w-prose text-base leading-relaxed text-white/85 sm:text-lg"
            variants={fadeInUp}
          >
            {content.subheadline}
          </motion.p>

          {/* CTA */}
          <motion.div
            className="mt-7 flex justify-center"
            variants={fadeInUp}
          >
            <Link
              to="/alumni/submit"
              className="inline-flex items-center justify-center rounded-2xl bg-white px-8 py-4 text-sm font-semibold text-[hsl(220,75%,26%)] shadow-lg transition hover:bg-white/95 focus:outline-none focus:ring-2 focus:ring-white/70 focus:ring-offset-2 focus:ring-offset-[hsl(220,75%,26%)]"
            >
              {content.ctaLabel}
            </Link>
          </motion.div>

          {/* Microcopy */}



        </div>
      </motion.div>
    </section>
  );
}
