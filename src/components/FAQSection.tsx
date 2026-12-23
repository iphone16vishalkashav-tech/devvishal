import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "What technologies do you specialize in?", a: "Node.js, Express.js, NestJS, MongoDB, MySQL, Redis, REST APIs and Socket.io, with hands-on cloud and CI/CD experience." },
  { q: "Are you open to remote and hybrid work?", a: "Yes. I'm open to remote roles in India or hybrid roles in Mohali, Chandigarh and Himachal Pradesh." },
  { q: "What kind of projects have you built?", a: "AI-powered SaaS, service marketplaces, real-time applications, payment integrations and developer tools. See the selected projects for details." },
  { q: "Do you handle production infrastructure?", a: "Yes. I've managed AWS, VPS, Nginx/Apache, DNS, PM2, Linux and automated deployments." },
  { q: "When can you join?", a: "I am available immediately for permanent, full-time day-shift opportunities." },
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
