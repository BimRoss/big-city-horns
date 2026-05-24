import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { AwardsStrip } from "@/components/AwardsStrip";
import { WhatYouGet } from "@/components/WhatYouGet";
import { Gallery } from "@/components/Gallery";
import { Testimonials } from "@/components/Testimonials";
import { SongList } from "@/components/SongList";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <main>
      <Header />
      <Hero />
      <AwardsStrip />
      <WhatYouGet />
      <Gallery />
      <Testimonials />
      <SongList />
      <ContactForm />
      <Footer />
    </main>
  );
}
