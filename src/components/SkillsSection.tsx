import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Backend & APIs",
    skills: ["Node.js", "Express.js", "RESTful APIs", "JWT Auth", "Webhooks", "Socket.io"],
  },
  {
    title: "Databases",
    skills: ["MongoDB", "MySQL", "Redis", "Query Optimization", "Indexing"],
  },
  {
    title: "DevOps & Cloud",
    skills: ["AWS (EC2, S3)", "GCP", "Nginx", "Apache", "CI/CD", "PM2", "Linux Admin"],
  },
  {
    title: "Processing & Queues",
    skills: ["Bull Queue", "Background Workers", "Cron Jobs", "Schedulers"],
  },
  {
    title: "Tools & Integrations",
    skills: ["GitHub", "GitLab", "Stripe", "PayPal", "Razorpay", "OpenAI"],
  },
  {
    title: "Frontend",
    skills: ["React.js", "Next.js", "jQuery", "AJAX"],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 bg-card/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="font-mono text-primary text-sm mb-2">{'// skills'}</p>
          <h2 className="font-mono text-3xl md:text-4xl font-bold text-foreground">
            Tech <span className="text-gradient">Stack</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-xl bg-background border border-border hover:border-primary/30 transition-colors"
            >
              <h3 className="font-mono text-sm text-primary mb-4">{`> ${cat.title}`}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-full text-xs font-mono bg-muted text-foreground border border-border"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
