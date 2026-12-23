import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import ExperienceSection from "@/components/ExperienceSection";

const ExperiencePage = () => (
  <div className="min-h-screen bg-background">
    <Helmet>
      <title>Work Experience | Vishal Kashav — Backend Engineer Resume</title>
      <meta name="description" content="Nearly 5 years of professional experience as a Node.js Backend Engineer at Logical Dot Tech, Au Ratio (US), and CQLsys Technologies. View work history." />
      <link rel="canonical" href="https://vishal.namezivo.com/experience" />
    </Helmet>
    <Navbar />
    <div className="pt-20">
      <ExperienceSection />
    </div>
    <footer className="py-8 border-t border-border text-center">
      <p className="font-mono text-xs text-muted-foreground">© 2026 Vishal Kashav. Built with passion.</p>
    </footer>
  </div>
);

export default ExperiencePage;
