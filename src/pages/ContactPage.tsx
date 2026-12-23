import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import ContactSection from "@/components/ContactSection";

const ContactPage = () => (
  <div className="min-h-screen bg-background">
    <Helmet>
      <title>Contact Vishal Kashav | Backend Software Engineer</title>
      <meta name="description" content="Get in touch with Vishal Kashav for permanent backend development roles. Email: cqlsysvishal@gmail.com. Based in Himachal Pradesh, India." />
      <link rel="canonical" href="https://vishal.namezivo.com/contact" />
    </Helmet>
    <Navbar />
    <div className="pt-20">
      <ContactSection />
    </div>
    <footer className="py-8 border-t border-border text-center">
      <p className="font-mono text-xs text-muted-foreground">© 2026 Vishal Kashav. Built with passion.</p>
    </footer>
  </div>
);

export default ContactPage;
