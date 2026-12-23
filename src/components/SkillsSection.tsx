import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Backend & APIs",
    skills: ["JavaScript (ES6+)", "Node.js", "Express.js", "NestJS", "REST APIs", "MVC", "JWT Auth", "Webhooks", "Socket.io"],
  },
  {
    title: "Databases",
    skills: ["MongoDB", "MySQL", "Redis", "Elasticsearch", "Query Optimization", "Indexing"],
  },
  {
    title: "DevOps & Cloud",
    skills: ["AWS (EC2, S3)", "GCP", "Firebase", "Render", "Linux", "Nginx", "Apache", "CI/CD", "GitHub Actions", "PM2", "VPS", "DNS", "cPanel"],
  },
  {
    title: "Processing & Queues",
    skills: ["Redis Caching", "Bull Queues", "Background Workers", "Cron Jobs", "Schedulers"],
  },
  {
    title: "Tools & Integrations",
    skills: ["Git", "GitHub", "GitLab", "Stripe", "PayPal", "Razorpay", "OpenAI API"],
  },
  {
    title: "Frontend (basic)",
    skills: ["React.js", "Next.js"],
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
