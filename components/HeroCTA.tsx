import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, useDragControls } from "framer-motion";
import heroVideo from "@/assets/hero-video.mp4";
import { earnedCtaVariants } from "@/lib/monasticMotion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useEffect, useState } from "react";
import { contentService } from "@/services/contentService";
import { FormattedText } from "@/components/FormattedText";
import { TrueFocus } from "@/components/ui/motion/TrueFocus";
import { ElectricBorder } from "@/components/ui/motion/ElectricBorder";
import { motionTokens } from "@/lib/motion-tokens";
import { GripVertical } from "lucide-react";

interface HeroCTAProps {
  previewMode?: boolean;
  previewContent?: any;
  forceMobile?: boolean;
  onElementChange?: (key: string, value: any) => void;
}

export function HeroCTA({ previewMode = false, previewContent, forceMobile, onElementChange }: HeroCTAProps) {
  const reducedMotion = useReducedMotion();
  const isScreenMobile = useMediaQuery("(max-width: 768px)");
  const isMobile = forceMobile ?? isScreenMobile; // Use prop if provided, else detect
  const badgeDragControls = useDragControls();
  const headlineDragControls = useDragControls();

  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const y = useTransform(scrollY, [0, 300], [0, 100]);

  const [content, setContent] = useState({
    badge: "Estd. 1965",
    headline: "Live A Legacy\nLeave A Legacy.",
    subheadline: "To commemorate our 60th milestone, we are releasing a heritage book to capture the history, memories, and stories of our incredible community. Your contribution is invaluable.",
    ctaLabel: "Share Your Memory",
    badge_x: 0, badge_y: 0,
    headline_x: 0, headline_y: 0,
    badge_x_mobile: 0, badge_y_mobile: 0,
    headline_x_mobile: 0, headline_y_mobile: 0,
    // Styling Defaults (Desktop)
    headline_size: 96, headline_spacing: -2, // px
    badge_size: 14, badge_spacing: 2, // px
    // Styling Defaults (Mobile)
    headline_size_mobile: 48, headline_spacing_mobile: -1,
    badge_size_mobile: 14, badge_spacing_mobile: 1,
  });

  // Sync with preview content
  useEffect(() => {
    if (previewMode && previewContent) {
      setContent(prev => ({
        ...prev,
        badge: previewContent.hero_badge || prev.badge,
        headline: previewContent.hero_headline || prev.headline,
        subheadline: previewContent.hero_subheadline || prev.subheadline,
        ctaLabel: previewContent.hero_cta_label || prev.ctaLabel,

        badge_x: parseFloat(previewContent.hero_badge_x) || 0,
        badge_y: parseFloat(previewContent.hero_badge_y) || 0,
        headline_x: parseFloat(previewContent.hero_headline_x) || 0,
        headline_y: parseFloat(previewContent.hero_headline_y) || 0,
        badge_x_mobile: parseFloat(previewContent.hero_badge_x_mobile) || 0,
        badge_y_mobile: parseFloat(previewContent.hero_badge_y_mobile) || 0,
        headline_x_mobile: parseFloat(previewContent.hero_headline_x_mobile) || 0,
        headline_y_mobile: parseFloat(previewContent.hero_headline_y_mobile) || 0,

        // Styling
        headline_size: parseFloat(previewContent.hero_headline_size) || 96,
        headline_spacing: parseFloat(previewContent.hero_headline_spacing) || -2,
        badge_size: parseFloat(previewContent.hero_badge_size) || 14,
        badge_spacing: parseFloat(previewContent.hero_badge_spacing) || 2,

        headline_size_mobile: parseFloat(previewContent.hero_headline_size_mobile) || 48,
        headline_spacing_mobile: parseFloat(previewContent.hero_headline_spacing_mobile) || -1,
        badge_size_mobile: parseFloat(previewContent.hero_badge_size_mobile) || 14,
        badge_spacing_mobile: parseFloat(previewContent.hero_badge_spacing_mobile) || 1,
      }));
    }
  }, [previewMode, previewContent]);

  // Fetch content
  useEffect(() => {
    if (previewMode) return;

    contentService.getSiteContent([
      'hero_badge', 'hero_subheadline', 'hero_cta_label',
      // Positioning
      'hero_badge_x', 'hero_badge_y',
      'hero_badge_x_mobile', 'hero_badge_y_mobile',
      // Styling
      'hero_badge_size', 'hero_badge_spacing',
      'hero_badge_size_mobile', 'hero_badge_spacing_mobile'
    ])
      .then(data => {
        const updates: any = {};
        data.forEach(item => {
          if (item.key === 'hero_badge') updates.badge = item.value;
          if (item.key === 'hero_headline') updates.headline = item.value;
          if (item.key === 'hero_subheadline') updates.subheadline = item.value;
          if (item.key === 'hero_cta_label') updates.ctaLabel = item.value;

          // Positioning
          if (item.key.includes('_x') || item.key.includes('_y')) {
            // Basic parsing mapping
            const keyMap: any = {
              'hero_badge_x': 'badge_x', 'hero_badge_y': 'badge_y',
              'hero_headline_x': 'headline_x', 'hero_headline_y': 'headline_y',
              'hero_badge_x_mobile': 'badge_x_mobile', 'hero_badge_y_mobile': 'badge_y_mobile',
              'hero_headline_x_mobile': 'headline_x_mobile', 'hero_headline_y_mobile': 'headline_y_mobile'
            };
            if (keyMap[item.key]) updates[keyMap[item.key]] = parseFloat(item.value) || 0;
          }

          // Styling
          const styleMap: any = {
            'hero_headline_size': 'headline_size', 'hero_headline_spacing': 'headline_spacing',
            'hero_badge_size': 'badge_size', 'hero_badge_spacing': 'badge_spacing',
            'hero_headline_size_mobile': 'headline_size_mobile', 'hero_headline_spacing_mobile': 'headline_spacing_mobile',
            'hero_badge_size_mobile': 'badge_size_mobile', 'hero_badge_spacing_mobile': 'badge_spacing_mobile'
          };

          if (styleMap[item.key]) {
            // Default logic if value is missing/NaN is handled in render or state init, here we just try parse
            const val = parseFloat(item.value);
            if (!isNaN(val)) updates[styleMap[item.key]] = val;
          }
        });
        if (Object.keys(updates).length > 0) {
          setContent(prev => ({ ...prev, ...updates }));
        }
      })
      .catch(console.error);
  }, [previewMode]);

  const handleDragEnd = (type: 'badge' | 'headline', info: any) => {
    if (!onElementChange) return;

    // Get current values based on mode
    const suffix = isMobile ? '_mobile' : '';
    const currentX = content[`${type}_x${suffix}` as keyof typeof content] as number;
    const currentY = content[`${type}_y${suffix}` as keyof typeof content] as number;

    const newX = Math.round(currentX + info.offset.x);
    const newY = Math.round(currentY + info.offset.y);

    onElementChange(`${type}_x${suffix}`, newX);
    onElementChange(`${type}_y${suffix}`, newY);
  };

  const handleTextBlur = (key: string, e: React.FocusEvent<HTMLElement>) => {
    if (onElementChange) {
      onElementChange(key, e.currentTarget.innerText);
    }
  };

  return (
    <section className="relative h-[85vh] overflow-hidden flex items-center justify-center">
      {/* Background with Video & Gradual Blur */}
      <div className="absolute inset-0 z-0">
        <motion.div style={{ y: previewMode ? 0 : y }} className="w-full h-full">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          >
            <source src={heroVideo} type="video/mp4" />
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
        style={{ opacity: previewMode ? 1 : opacity, y: previewMode ? 0 : y }} // Disable scroll float in preview
        className="relative z-10 w-full flex flex-col items-center justify-center"
      >
        {/* Badge Container */}
        <motion.div
          className={`relative mb-8 ${previewMode ? 'group' : ''}`}
          animate={{
            x: isMobile ? content.badge_x_mobile : content.badge_x,
            y: isMobile ? content.badge_y_mobile : content.badge_y
          }}
          drag={previewMode}
          dragListener={false}
          dragControls={badgeDragControls}
          dragMomentum={false}
          onDragEnd={(_, info) => handleDragEnd('badge', info)}
        >
          {/* Drag Handle */}
          {previewMode && (
            <div
              className="absolute -left-10 top-1/2 -translate-y-1/2 p-2 cursor-grab active:cursor-grabbing text-white/40 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
              onPointerDown={(e) => badgeDragControls.start(e)}
            >
              <GripVertical size={20} />
            </div>
          )}

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: motionTokens.easing.enter }}
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 ${previewMode ? 'border-dashed border-white/40 hover:bg-white/20' : ''}`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span
              className="font-medium transition-all duration-300 outline-none flex items-center gap-1.5"
              contentEditable={previewMode}
              suppressContentEditableWarning
              onBlur={(e) => handleTextBlur('badge', e)}
              style={{
                fontSize: `${isMobile ? content.badge_size_mobile : content.badge_size}px`,
                letterSpacing: `${isMobile ? content.badge_spacing_mobile : content.badge_spacing}px`
              }}
            >
              {content.badge === 'Estd. 1965' ? (
                <>
                  <span className="text-[0.65em] opacity-80 uppercase tracking-wider relative top-[1px]">Estd.</span>
                  <span>1965</span>
                </>
              ) : content.badge}
            </span>
          </motion.div>
        </motion.div>

        {/* Headline Container */}
        <motion.div
          className="relative mb-8 text-center px-4 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <TrueFocus delay={0.2} className="inline-block text-left">
            <h1
              className="font-serif text-white leading-tight"
              style={{ fontSize: isMobile ? '36px' : '90px' }}
            >
              &quot;Live A Legacy<br />
              <span className="opacity-0">&quot;</span>Leave A Legacy&quot;
            </h1>
          </TrueFocus>
        </motion.div>

        {/* Subheadline Container */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto font-light leading-relaxed mb-12 text-center px-4"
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
