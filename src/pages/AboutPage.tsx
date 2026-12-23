import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import AboutSection from "@/components/AboutSection";

const AboutPage = () => (
  <div className="min-h-screen bg-background">
    <Helmet>
      <title>About Vishal Kashav | Backend Software Engineer</title>
      <meta name="description" content="Learn about Vishal Kashav — a Backend Software Engineer with nearly 5 years of experience in Node.js, AWS, MongoDB, and scalable system design." />
      <link rel="canonical" href="https://vishal.namezivo.com/about" />
    </Helmet>
    <Navbar />
    <div className="pt-20">
      <AboutSection />
    </div>
    <footer className="py-8 border-t border-border text-center">
      <p className="font-mono text-xs text-muted-foreground">© 2026 Vishal Kashav. Built with passion.</p>
    </footer>
  </div>
);

export default AboutPage;
