import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import FreelanceSection from "@/components/FreelanceSection";
import FAQSection from "@/components/FAQSection";

const FreelancePage = () => (
  <div className="min-h-screen bg-background">
    <Helmet>
      <title>Hire Vishal Kashav | Freelance Node.js Developer on Fiverr</title>
      <meta name="description" content="Hire Vishal Kashav for freelance Node.js, MERN stack, and backend development. Available on Fiverr. Full-stack web apps, APIs, real-time systems starting from $50." />
      <link rel="canonical" href="https://devvishal.lovable.app/freelance" />
    </Helmet>
    <Navbar />
    <div className="pt-20">
      <FreelanceSection />
      <FAQSection />
    </div>
    <footer className="py-8 border-t border-border text-center">
      <p className="font-mono text-xs text-muted-foreground">© 2026 Vishal Kashav. Built with passion.</p>
    </footer>
  </div>
);

export default FreelancePage;
