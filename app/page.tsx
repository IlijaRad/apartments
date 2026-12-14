import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Accommodation from "@/components/Accommodation";
import AboutSection from "@/components/AboutSection";
import Location from "@/components/Location";
import Contact from "@/components/Contact";
import BackToTopButton from "@/components/BackToTopButton";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Gallery>
          <Accommodation />
        </Gallery>
        <AboutSection />
        <Location />
        <Contact />
      </main>
      <BackToTopButton />
      <Footer />
    </>
  );
}
