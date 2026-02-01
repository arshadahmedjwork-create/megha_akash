import React from 'react';
import { content } from '@/data/content';

import AuthorsNoteSeal from './AuthorsNoteSeal';
import ScrollReveal from "@/components/ui/motion/ScrollReveal";

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-background border-t border-primary/10 overflow-hidden text-primary">
      {/* Noise Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-multiply"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
      />



      <div className="relative z-10 max-w-7xl mx-auto py-16 px-6">
        <ScrollReveal>
          <div className="flex flex-col items-center text-center gap-8">
            {/* Brand lockup */}
            <div className="flex items-center gap-3">
              <div className="text-center">
                <p className="text-lg font-serif font-bold tracking-wide text-primary">
                  {content.brand.title}
                </p>
                <p className="text-sm text-primary/80 font-medium tracking-wider uppercase mt-1">
                  {content.brand.subtitle}
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="w-16 h-px bg-primary/20" />

            {/* Links */}
            <div className="flex items-center gap-8 flex-wrap justify-center">
              {content.footer.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm font-medium text-primary/70 hover:text-primary transition-all duration-300 hover:scale-105 tracking-wide relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary/40 transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>

            {/* Copyright */}
            <p className="text-xs text-primary/50 tracking-wider">
              {content.footer.copyright}
            </p>
          </div>
        </ScrollReveal>
      </div>

      {/* Author Button - Fixed Position (Managed by Component) */}
      <AuthorsNoteSeal />
    </footer>
  );
};

export default Footer;
