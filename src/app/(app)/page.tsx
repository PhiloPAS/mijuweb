import { HeroSection } from '@/components/home/HeroSection';
import { CategoriesSection } from '@/components/home/CategoriesSection';
import { FeaturesSection } from '@/components/home/FeaturesSection';
import { GalleryCarousel } from '@/components/home/GalleryCarousel';
import { CTASection } from '@/components/home/CTASection';
import { Metadata } from 'next';

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <HeroSection />
      <GalleryCarousel />
      <CategoriesSection />
      <FeaturesSection />
      <CTASection />
    </main>
  );
}
