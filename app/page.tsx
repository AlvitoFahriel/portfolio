import { AboutStory } from "@/components/sections/about-story";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { Navbar } from "@/components/navbar";
import { ProjectsGallery } from "@/components/sections/projects-gallery";
import { Skills } from "@/components/sections/skills";
import { SmoothScroll } from "@/components/smooth-scroll";

export default function Home() {
  return (
    <SmoothScroll>
      <Navbar />
      <main>
        <Hero />
        <AboutStory />
        <Skills />
        <ProjectsGallery />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
