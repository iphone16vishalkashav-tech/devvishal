import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import ProjectsSection from "@/components/ProjectsSection";

const ProjectsPage = () => (
  <div className="min-h-screen bg-background">
    <Helmet>
      <title>Projects & Portfolio | Vishal Kashav — Go4Task, FynTools & SaaS</title>
      <meta name="description" content="Explore Go4Task, FynTools, Smartly Build and selected production backend projects by Vishal Kashav." />
      <link rel="canonical" href="https://vishal.namezivo.com/projects" />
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
