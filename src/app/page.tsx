import Spine from "@/components/Spine";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Treatments from "@/components/Treatments";
import Why from "@/components/Why";
import About from "@/components/About";
import Reviews from "@/components/Reviews";
import Visit from "@/components/Visit";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import MobileCallBar from "@/components/MobileCallBar";

export default function Home() {
  return (
    <>
      <Spine />
      <Navbar />
      <main className="relative pb-14 sm:pb-0">
        <Hero />
        <Treatments />
        <Why />
        <About />
        <Reviews />
        <Visit />
        <FinalCta />
      </main>
      <Footer />
      <MobileCallBar />
    </>
  );
}
