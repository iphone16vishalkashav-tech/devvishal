import { motion } from "framer-motion";

const experiences = [
  {
    role: "MERN Stack Developer & DevOps",
    company: "Logical Dot Tech, Mohali",
    location: "Remote",
    period: "Sep 2024 – Aug 2026",
    highlights: [
      "Architected an AI-powered SaaS website builder using Node.js and Next.js",
      "Implemented Redis caching, Bull queues, and background workers for bulk publishing",
      "Managed complete server infrastructure including VPS, Nginx, and one-click deployments",
      "Built reusable monorepo architecture and real-time Socket.io features; improved SEO through Next.js SSR and structured data",
    ],
  },
  {
    role: "MERN Stack Developer & Server Manager",
    company: "Au Ratio (US-based)",
    location: "Remote",
    period: "Jan 2024 – Jul 2024",
    highlights: [
      "Enhanced scalability and performance of MERN stack applications",
      "Implemented real-time communication using Socket.io",
      "Managed AWS & Kamatera server configurations, improving uptime",
    ],
  },
  {
    role: "Node.js Developer",
    company: "CQLsys Technologies",
    location: "India",
    period: "Dec 2021 – Jan 2024",
    highlights: [
      "Led backend development for multiple client applications using Node.js and Express.js",
      "Integrated Stripe, PayPal, and Razorpay payment gateways",
      "Reduced server load times by 30% through optimization",
      "Implemented scalable solutions using MongoDB and MySQL",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="font-mono text-primary text-sm mb-2">{'// experience'}</p>
          <h2 className="font-mono text-3xl md:text-4xl font-bold text-foreground">
            Work <span className="text-gradient">History</span>
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-border" />
          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative pl-8 md:pl-20"
              >
                <div className="absolute left-0 md:left-8 top-2 w-3 h-3 rounded-full bg-primary -translate-x-[6px] shadow-[var(--glow-primary)]" />
                <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                    <h3 className="font-mono text-lg font-semibold text-foreground">{exp.role}</h3>
                    <span className="font-mono text-xs text-primary">{exp.period}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    {exp.company} · {exp.location}
                  </p>
                  <ul className="space-y-2">
                    {exp.highlights.map((h, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="text-primary mt-1 shrink-0">▸</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
