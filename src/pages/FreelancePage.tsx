import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import FreelanceSection from "@/components/FreelanceSection";
import FAQSection from "@/components/FAQSection";

const FreelancePage = () => (
  <div className="min-h-screen bg-background">
    <Helmet>
      <title>Availability | Vishal Kashav – Backend Software Engineer</title>
      <meta name="description" content="Vishal Kashav is available immediately for permanent, full-time Node.js and backend engineering roles, remote in India or hybrid in Mohali, Chandigarh and Himachal Pradesh." />
      <link rel="canonical" href="https://vishal.namezivo.com/freelance" />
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
