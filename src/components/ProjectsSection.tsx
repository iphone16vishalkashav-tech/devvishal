import { motion } from "framer-motion";
import { ExternalLink, Smartphone } from "lucide-react";
import fyntoolsImg from "@/assets/project-fyntools.png";
import namezivoImg from "@/assets/project-namezivo.png";

const projects = [
  {
    title: "FynTools",
    description: "A suite of 90+ free financial, developer, and productivity tools built for modern workflows. 100K+ happy users.",
    tech: ["Node.js", "React", "MongoDB"],
    link: "https://fyntools.com",
    featured: true,
    image: fyntoolsImg,
  },
  {
    title: "Namezivo",
    description: "AI-powered domain name generator and availability checker for businesses and startups. Bulk check up to 500 domains.",
    tech: ["Node.js", "Next.js", "MySQL"],
    link: "https://namezivo.com",
    featured: true,
    image: namezivoImg,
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
    appStore: "playstore",
    storeLink: "https://play.google.com/store",
  },
  {
    title: "SoCal Assemblies of God+",
    description: "App connecting pastors and leaders with event registration, devotions, leadership resources, and mission projects with full admin panel.",
    tech: ["Node.js", "MySQL"],
    featured: false,
    appStore: "appstore",
    storeLink: "https://apps.apple.com/us/app/socal-assemblies-of-god/id6469647381",
  },
  {
    title: "Black Girl Stylist",
    description: "Salon booking app with real-time slot availability and Stripe payment integration.",
    tech: ["Node.js", "Stripe", "MySQL"],
    featured: false,
    appStore: "appstore",
    storeLink: "https://apps.apple.com/",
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

        {/* Featured projects with images */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {projects.filter(p => p.featured).map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              className="group rounded-xl bg-background border border-border hover:border-primary/30 transition-all duration-500 overflow-hidden"
            >
              {project.image && (
                <div className="relative overflow-hidden h-48">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.4 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                </div>
              )}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-mono text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 inline-block"
                    >
                      <ExternalLink className="w-5 h-5" />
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
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other projects */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.filter(p => !p.featured).map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group p-6 rounded-xl bg-background border border-border hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-mono text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <div className="flex gap-2">
                  {project.appStore && (
                     <a
                       href={project.storeLink}
                       target="_blank"
                       rel="noopener noreferrer"
                       className="inline-flex items-center gap-1 text-xs font-mono text-secondary border border-secondary/30 rounded px-2 py-0.5 hover:bg-secondary/10 hover:border-secondary/50 transition-colors"
                     >
                       <Smartphone className="w-3 h-3" />
                       {project.appStore === "playstore" ? "Play Store" : "App Store"}
                     </a>
                   )}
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
