import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import GallerySection from '@/components/sections/gallery-section';

export default function GaleriePage() {
  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <Header />
      <main className="flex-1">
        <GallerySection />
      </main>
      <Footer />
    </div>
  );
}
