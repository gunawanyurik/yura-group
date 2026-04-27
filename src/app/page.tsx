import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import BusinessEcosystem from "@/components/sections/BusinessEcosystem";
import JourneyTimeline from "@/components/sections/JourneyTimeline";
import OurValues from "@/components/sections/OurValues";
import VisiMisi from "@/components/sections/VisiMisi";
import StatsCounter from "@/components/ui/StatsCounter";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      
      <VisiMisi />

      {/* Stats Section */}
      <section className="relative -mt-16 z-20 container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatsCounter end={1000} suffix="+" title="Koneksi Terjalin" delay={0.2} />
          <StatsCounter end={10000} suffix="+" title="Risol Terjual" delay={0.4} />
          <StatsCounter end={5} suffix="+" title="Unit Bisnis Aktif" delay={0.6} />
        </div>
      </section>

      <BusinessEcosystem />
      <JourneyTimeline />
      <OurValues />
      <Footer />
    </main>
  );
}
