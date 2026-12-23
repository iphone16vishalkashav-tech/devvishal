import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import SkillsSection from "@/components/SkillsSection";

const SkillsPage = () => (
  <div className="min-h-screen bg-background">
    <Helmet>
      <title>Skills & Tech Stack | Vishal Kashav — Node.js, AWS, DevOps</title>
      <meta name="description" content="Explore Vishal Kashav's tech stack: Node.js, Express.js, NestJS, MongoDB, MySQL, Redis, AWS EC2/S3, Nginx, PM2, CI/CD, GitHub Actions, React.js, and more." />
      <link rel="canonical" href="https://vishal.namezivo.com/skills" />
    </Helmet>
    <Navbar />
    <div className="pt-20">
      <SkillsSection />
    </div>
    <footer className="py-8 border-t border-border text-center">
      <p className="font-mono text-xs text-muted-foreground">© 2026 Vishal Kashav. Built with passion.</p>
    </footer>
  </div>
);

export default SkillsPage;
