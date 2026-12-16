import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { SocialBar } from "@/components/SocialBar";
import { Stats } from "@/components/Stats";
import { Bio } from "@/components/Bio";
import { Universe } from "@/components/Universe";
import { Videos } from "@/components/Videos";
import { Brands } from "@/components/Brands";
import { Events } from "@/components/Events";
import { YoutubeProject } from "@/components/YoutubeProject";
import { youtube } from "@/content/celia";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Glitter } from "@/components/Glitter";
import { RevealOnScroll } from "@/components/RevealOnScroll";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <main id="main-content">
        <SocialBar />
        <Stats />
        <Bio />
        <Universe />
        <Videos />
        <Brands />
        <Events />
        {youtube.visible && <YoutubeProject />}
        <Contact />
      </main>
      <Footer />
      <Glitter />
      <RevealOnScroll />
    </>
  );
}
