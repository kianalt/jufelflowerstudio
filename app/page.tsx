import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import ShopCategories from "@/components/ShopCategories";
import ProductCollection from "@/components/ProductCollection";
import Advantages from "@/components/Advantages";
import AboutSection from "@/components/AboutSection";
import Faq from "@/components/Faq";
import EventCarousel from "@/components/EventCarousel";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Marquee />
      <ShopCategories />
      <ProductCollection />
      <Advantages />
      <AboutSection />
      <Faq />
      <EventCarousel />
      <Contact />
    </>
  );
}
