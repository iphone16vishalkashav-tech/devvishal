import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What technologies do you specialize in?",
    a: "I specialize in Node.js, Express.js, MongoDB, MySQL, Redis, AWS (EC2, S3), and DevOps tools like Nginx, PM2, and CI/CD pipelines. I also have experience with React.js and Next.js for full-stack development.",
  },
  {
    q: "Are you open to remote work?",
    a: "Yes! I have extensive experience working remotely with US-based and international teams. I'm comfortable with async communication and different time zones.",
  },
  {
    q: "What kind of projects have you built?",
    a: "I've built AI-powered SaaS platforms, real-time multiplayer games, salon booking apps, ID card makers, domain name generators, and 90+ utility tools. My projects serve thousands of users in production.",
  },
  {
    q: "Do you handle DevOps and server management?",
    a: "Absolutely. I manage complete server infrastructure including VPS setup, Nginx/Apache configuration, domain/DNS management, SSL certificates, and automated deployments via FTP/SSH/cPanel.",
  },
  {
    q: "How can we start working together?",
    a: "Reach out via email at cqlsysvishal@gmail.com, connect on LinkedIn, or hire me directly on Fiverr at fiverr.com/vishalxvibe. I'm open to full-time roles, contract work, and freelance projects.",
  },
  {
    q: "Are you available for freelance work?",
    a: "Yes! I'm actively available for freelance projects. You can hire me on Fiverr at fiverr.com/vishalxvibe for Node.js backend development, full-stack web apps, real-time systems, and MERN stack projects starting from $50.",
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-card/50">
      <div className="container mx-auto px-6 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="font-mono text-primary text-sm mb-2">{'// faq'}</p>
          <h2 className="font-mono text-3xl md:text-4xl font-bold text-foreground">
            Frequently <span className="text-gradient">Asked</span>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-xl border border-border bg-background overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-muted/30 transition-colors"
              >
                <span className="font-mono text-sm font-medium text-foreground pr-4">{faq.q}</span>
                <motion.div
                  animate={{ rotate: openIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-4 h-4 text-primary shrink-0" />
                </motion.div>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed font-body">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
