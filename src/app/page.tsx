import { CoreExpertise } from "@/components/sections/CoreExpertise";
import { ExperienceStack } from "@/components/sections/ExperienceStack";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/sections/Navbar";
import { Recommendations } from "@/components/sections/Recommendations";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { SkillsMarquee } from "@/components/sections/SkillsMarquee";
import { BackToTop } from "@/components/ui/BackToTop";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SkillsMarquee />
        <SelectedWork />
        <CoreExpertise />
        <ExperienceStack />
        <Recommendations />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
