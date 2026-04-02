import { motion } from "framer-motion";
import { ExternalLink, Briefcase, DollarSign, Clock } from "lucide-react";
import fiverrImg from "@/assets/fiverr-profile.png";

const services = [
  { title: "Full Stack Web Applications", price: "From $50", icon: Briefcase },
  { title: "Custom Real-Time Web Apps", price: "From $150", icon: Clock },
  { title: "MERN Stack Development", price: "From $90", icon: DollarSign },
];

const FreelanceSection = () => {
  return (
    <section id="freelance" className="py-24 bg-card/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="font-mono text-primary text-sm mb-2">{'// freelance'}</p>
          <h2 className="font-mono text-3xl md:text-4xl font-bold text-foreground">
            Available for <span className="text-gradient">Hire</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl">
            I'm available for freelance projects. Whether you need a backend API, full-stack web app, or server infrastructure setup — I'm here to help.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Fiverr profile screenshot */}
          <motion.a
            href="https://www.fiverr.com/vishalxvibe/"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="block rounded-xl overflow-hidden border border-border hover:border-primary/40 transition-all group"
          >
            <img
              src={fiverrImg}
              alt="Vishal Kashav Fiverr Profile – Hire for Node.js and MERN Stack Development"
              className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-500"
              loading="lazy"
            />
            <div className="p-4 bg-background flex items-center justify-between">
              <span className="font-mono text-sm text-foreground">@vishalxvibe on Fiverr</span>
              <ExternalLink className="w-4 h-4 text-primary" />
            </div>
          </motion.a>

          {/* Services */}
          <div className="space-y-4">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ x: 5 }}
                className="p-5 rounded-xl bg-background border border-border hover:border-primary/30 transition-all flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <s.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-mono text-sm font-semibold text-foreground">{s.title}</h3>
                  <p className="text-xs text-primary font-mono">{s.price}</p>
                </div>
              </motion.div>
            ))}

            <motion.a
              href="https://www.fiverr.com/vishalxvibe/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-mono text-sm font-semibold hover:shadow-[var(--glow-primary)] transition-all"
            >
              <Briefcase className="w-4 h-4" /> Hire Me on Fiverr
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FreelanceSection;
