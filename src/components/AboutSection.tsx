import { motion } from "framer-motion";
import { Server, Cloud, Database, Terminal } from "lucide-react";

const stats = [
  { icon: Terminal, label: "Years Experience", value: "4+" },
  { icon: Server, label: "Production Systems", value: "15+" },
  { icon: Cloud, label: "Cloud Deployments", value: "20+" },
  { icon: Database, label: "APIs Built", value: "50+" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="font-mono text-primary text-sm mb-2">{'// about'}</p>
          <h2 className="font-mono text-3xl md:text-4xl font-bold text-foreground">
            Who I <span className="text-gradient">Am</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-muted-foreground leading-relaxed mb-6 font-body">
              Experienced Node.js Backend Developer with 4+ years of expertise in designing and building scalable, 
              high-performance web applications and distributed systems. Proficient in Node.js, Express, MongoDB, 
              and MySQL, with strong experience in RESTful API development, system architecture, and server-side optimization.
            </p>
            <p className="text-muted-foreground leading-relaxed font-body">
              Skilled in AWS cloud infrastructure, CI/CD pipelines, Redis caching, Bull queues, and end-to-end server 
              management. Built production-grade applications including an AI-powered website builder, real-time systems, 
              and automation tools serving thousands of users.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className="p-6 rounded-xl bg-card border border-border hover:glow-border transition-all duration-300"
              >
                <stat.icon className="w-6 h-6 text-primary mb-3" />
                <p className="font-mono text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
