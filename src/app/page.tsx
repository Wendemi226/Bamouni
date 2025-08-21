'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HeroSection from '@/components/sections/hero-section';
import LoadingAnimation from '@/components/loading-animation';
import AboutSection from '@/components/sections/about-section';
import TimelineSection from '@/components/sections/timeline-section';
import FoundationProjectSection from '@/components/sections/foundation-project-section';
import GallerySection from '@/components/sections/gallery-section';
import ArticlesSection from '@/components/sections/articles-section';
import TributeSection from '@/components/sections/tribute-section';

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time for the animation to be visible
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingAnimation />;
  }

  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <TimelineSection />
        <FoundationProjectSection />
        <GallerySection />
        <ArticlesSection />
        <TributeSection />
      </main>
      <Footer />
    </div>
  );
}
