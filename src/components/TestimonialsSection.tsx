import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Rohit Sharma",
    role: "CTO, Logical Dot Tech",
    text: "Vishal is an exceptional backend engineer. His ability to architect scalable systems and manage complex server infrastructure is remarkable. He single-handedly built our AI-powered website builder's backend.",
    rating: 5,
  },
  {
    name: "James Mitchell",
    role: "Founder, Au Ratio (US)",
    text: "Working with Vishal remotely was seamless. He delivered real-time features with Socket.io, managed our AWS infrastructure, and consistently improved performance. Highly dependable and skilled.",
    rating: 5,
  },
  {
    name: "Priya Verma",
    role: "Project Manager, CQLsys Technologies",
    text: "Vishal led backend development for multiple client projects with professionalism. His expertise in payment gateway integrations and API optimization reduced our server load by 30%.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="font-mono text-primary text-sm mb-2">{'// testimonials'}</p>
          <h2 className="font-mono text-3xl md:text-4xl font-bold text-foreground">
            What People <span className="text-gradient">Say</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -5 }}
              className="group relative p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300"
            >
              <Quote className="w-8 h-8 text-primary/20 mb-4" />
              <p className="text-sm text-muted-foreground leading-relaxed mb-6 font-body">
                "{t.text}"
              </p>
              <div className="flex gap-1 mb-3">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="font-mono text-sm font-semibold text-foreground">{t.name}</p>
              <p className="text-xs text-muted-foreground">{t.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
