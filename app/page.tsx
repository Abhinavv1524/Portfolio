import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ProjectsSection } from "@/components/projects-section"
import { SkillsSection } from "@/components/skills-section"
import { EducationSection } from "@/components/education-section"
import { CertificationsSection } from "@/components/certifications-section"
import { AchievementsSection } from "@/components/achievements-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { Navigation } from "@/components/navigation"

export default function Home() {
  return (
    <main className="min-h-screen bg-black relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/8 to-blue-500/8 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-blue-500/8 to-cyan-500/8 rounded-full blur-2xl animate-pulse delay-1000"></div>
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-indigo-500/4 to-purple-500/4 rounded-full blur-2xl animate-spin"
          style={{ animationDuration: "40s" }}
        ></div>
      </div>

      <Navigation />
      <HeroSection />
      <div className="animate-fadeInUp">
        <AboutSection />
      </div>
      <div className="animate-fadeInUp" style={{ animationDelay: "0.2s" }}>
        <ProjectsSection />
      </div>
      <div className="animate-fadeInUp" style={{ animationDelay: "0.4s" }}>
        <SkillsSection />
      </div>
      <div className="animate-fadeInUp" style={{ animationDelay: "0.6s" }}>
        <EducationSection />
      </div>
      <div className="animate-fadeInUp" style={{ animationDelay: "0.8s" }}>
        <CertificationsSection />
      </div>
      <div className="animate-fadeInUp" style={{ animationDelay: "1s" }}>
        <AchievementsSection />
      </div>
      <div className="animate-fadeInUp" style={{ animationDelay: "1.2s" }}>
        <ContactSection />
      </div>
      <Footer />
    </main>
  )
}
