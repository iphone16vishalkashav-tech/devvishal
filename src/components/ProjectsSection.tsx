import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "FynTools",
    description: "A suite of financial and productivity tools built for modern workflows.",
    tech: ["Node.js", "React", "MongoDB"],
    link: "https://fyntools.com",
    featured: true,
  },
  {
    title: "Namezivo",
    description: "Creative naming and branding platform for businesses and startups.",
    tech: ["Node.js", "Next.js", "MySQL"],
    link: "https://namezivo.com",
    featured: true,
  },
  {
    title: "Smartly Build",
    description: "AI-powered SaaS website builder generating fully customizable geo-targeted business websites at scale. Features drag-and-drop editor, automated SEO, and one-click VPS deployment.",
    tech: ["Node.js", "Next.js", "OpenAI", "Redis", "Bull Queue"],
    featured: false,
  },
  {
    title: "UK Pride – ID Card Maker",
    description: "An ID card maker app for schools and industries with customizable templates and bulk Excel import.",
    tech: ["Node.js", "Socket.io", "MongoDB", "React.js"],
    featured: false,
  },
  {
    title: "Black Girl Stylist",
    description: "Salon booking app with real-time slot availability and Stripe payment integration.",
    tech: ["Node.js", "Stripe", "MySQL"],
    featured: false,
  },
  {
    title: "CatchMe",
    description: "A real-time multiplayer game where users create games and compete for coin rewards.",
    tech: ["Node.js", "Socket.io", "MySQL"],
    featured: false,
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 bg-card/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="font-mono text-primary text-sm mb-2">{'// projects'}</p>
          <h2 className="font-mono text-3xl md:text-4xl font-bold text-foreground">
            Featured <span className="text-gradient">Work</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`group p-6 rounded-xl bg-background border border-border hover:border-primary/30 transition-all duration-300 ${
                project.featured ? "md:col-span-1 lg:col-span-1" : ""
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-mono text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="px-2 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary border border-primary/20">
                    {t}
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

export default ProjectsSection;
