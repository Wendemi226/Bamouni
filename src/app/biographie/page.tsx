import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import TimelineSection from '@/components/sections/timeline-section';

export default function BiographiePage() {
  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <Header />
      <main className="flex-1">
        <TimelineSection />
      </main>
      <Footer />
    </div>
  );
}
