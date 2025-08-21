import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import FoundationProjectSection from '@/components/sections/foundation-project-section';

export default function ProjetPage() {
  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <Header />
      <main className="flex-1">
        <FoundationProjectSection />
      </main>
      <Footer />
    </div>
  );
}
