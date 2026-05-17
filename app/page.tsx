import Header from "@/components/Header";
import Hero from "@/components/Hero";

import IntelligenceSection from "@/components/IntelligenceSection";
import ConnectSection from "@/components/ConnectSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="grow">
        <Hero />

        <IntelligenceSection />
        <ConnectSection />
      </main>
      <Footer />
    </div>
  );
}
