import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import TributeSection from '@/components/sections/tribute-section';

export default function LivreDOrPage() {
  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <Header />
      <main className="flex-1">
        <TributeSection />
      </main>
      <Footer />
    </div>
  );
}
