import Navbar from "@/components/navbar/Navbar";
import BerandaSection from "@/components/sections/BerandaSection";
import AboutSection from "@/components/sections/AboutSection";
import PesanSection from "@/components/sections/PesanSection";
import GaleriSection from "@/components/sections/GaleriSection";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <BerandaSection />
      <AboutSection />
      <PesanSection />
      <GaleriSection />
      <Footer />
    </main>
  );
}
