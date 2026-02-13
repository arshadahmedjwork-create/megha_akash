import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ScrollProgress } from "@/components/ScrollProgress";
import { Navbar } from "@/components/Navbar";
import { HeroCTA } from "@/components/HeroCTA";
import { DynamicGallery } from "@/components/DynamicGallery";
import MottoSection from "@/components/MottoSection";
import PillarsSection from "@/components/PillarsSection";
import FounderQuoteSection from "@/components/FounderQuoteSection";
import SistersSection from "@/components/SistersSection";
import AuthorsNoteSeal from "@/components/AuthorsNoteSeal";
import { CarouselSection } from "@/components/CarouselSection";

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <ScrollProgress />

      <Navbar />
      <main className="flex-1">
        <HeroCTA />

        <MottoSection />
        <CarouselSection />
        <PillarsSection />
        <FounderQuoteSection />
        <SistersSection />
        <AuthorsNoteSeal />

        <div className="my-8"></div>
        <DynamicGallery />
      </main>
    </div>
  );
};

export default HomePage;
