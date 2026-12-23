import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import FreelanceSection from "@/components/FreelanceSection";
import BlogSection from "@/components/BlogSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Vishal Kashav | Backend Software Engineer – Node.js & Cloud</title>
        <meta name="description" content="Vishal Kashav, Backend Software Engineer with nearly 5 years of experience in Node.js, MongoDB, MySQL, Redis, AWS and production deployments. Open to permanent remote and hybrid roles." />
        <link rel="canonical" href="https://vishal.namezivo.com/" />
      </Helmet>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <FreelanceSection />
      <ContactSection />
      <BlogSection />
      <FAQSection />
      <footer className="py-8 border-t border-border text-center">
        <p className="font-mono text-xs text-muted-foreground">
          © 2026 Vishal Kashav. Built with passion.
        </p>
      </footer>
    </div>
  );
};

export default Index;
