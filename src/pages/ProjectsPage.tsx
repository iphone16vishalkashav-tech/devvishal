import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import ProjectsSection from "@/components/ProjectsSection";

const ProjectsPage = () => (
  <div className="min-h-screen bg-background">
    <Helmet>
      <title>Projects & Portfolio | Vishal Kashav — FynTools, Namezivo & More</title>
      <meta name="description" content="Explore Vishal Kashav's portfolio: FynTools (90+ tools, 100K users), Namezivo (AI domain generator), Smartly Build (AI SaaS), and mobile apps on App Store & Play Store." />
      <link rel="canonical" href="https://devvishal.lovable.app/projects" />
    </Helmet>
    <Navbar />
    <div className="pt-20">
      <ProjectsSection />
    </div>
    <footer className="py-8 border-t border-border text-center">
      <p className="font-mono text-xs text-muted-foreground">© 2026 Vishal Kashav. Built with passion.</p>
    </footer>
  </div>
);

export default ProjectsPage;
