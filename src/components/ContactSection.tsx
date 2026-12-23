import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, MapPin } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="font-mono text-primary text-sm mb-2">{'// contact'}</p>
          <h2 className="font-mono text-3xl md:text-4xl font-bold text-foreground mb-4">
            Let's <span className="text-gradient">Connect</span>
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Available immediately for permanent backend engineering roles. For interviews or recruitment enquiries, contact me directly.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center items-center"
        >
          <a
            href="mailto:cqlsysvishal@gmail.com"
            className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-primary text-primary-foreground font-mono text-sm font-semibold hover:shadow-[var(--glow-primary)] transition-shadow"
          >
            <Mail className="w-4 h-4" /> cqlsysvishal@gmail.com
          </a>
          <a
            href="tel:+918219891913"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-foreground font-mono text-sm hover:border-primary/40 transition-colors"
          >
            <Phone className="w-4 h-4 text-primary" /> +91 82198-91913
          </a>
          <a
            href="https://www.linkedin.com/in/vishal-k-4b7043165"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-foreground font-mono text-sm hover:border-primary/40 transition-colors"
          >
            <Linkedin className="w-4 h-4 text-primary" /> LinkedIn
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-8 flex items-center justify-center gap-2 text-sm text-muted-foreground"
        >
          <MapPin className="w-4 h-4" /> Una, Himachal Pradesh, India
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
