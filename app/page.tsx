import { AboutSection } from "@/components/about-section";
import { BeyondTheCodeSection } from "@/components/beyond-the-code-section";
import { ContactSection, SiteFooter } from "@/components/contact-section";
import { ExperienceSection } from "@/components/experience-section";
import { ExpertiseSection } from "@/components/expertise-section";
import { HomeHero } from "@/components/home-hero";
import { SelectedWorkSection } from "@/components/selected-work-section";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <div className="site-shell" id="home-page">
      <SiteHeader />
      <main>
        <HomeHero />
        <AboutSection />
        <ExperienceSection />
        <ExpertiseSection />
        <SelectedWorkSection />
        <BeyondTheCodeSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
