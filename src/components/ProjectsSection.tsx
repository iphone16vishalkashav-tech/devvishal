import { motion } from "framer-motion";
import { ArrowUpRight, Globe, Briefcase } from "lucide-react";

type Project = {
  title: string;
  description: string;
  details: string[];
  tech?: string[];
  link?: string;
};

const independent: Project[] = [
  {
    title: "Go4Task",
    description: "Co-founder · Live local services marketplace",
    details: [
      "Connects customers and nearby service professionals.",
      "Supports service requests, competing provider offers and booking confirmation.",
      "Customer phone verification, provider KYC and booking management."
    ],
    link: "https://go4task.com/",
  },
  {
    title: "FynTools",
    description: "Independent web product · Online utility platform",
    details: [
      "Developed browser-based tools for developers, businesses and individuals.",
      "Includes JSON utilities, URL shortening, QR code generation, calculators and converters.",
      "Built with a focus on usability and search-friendly web delivery."
    ],
    tech: ["Next.js", "Web utilities"],
    link: "https://fyntools.com/",
  },
];

const professional: Project[] = [
  {
    title: "Smartly Build",
    description: "AI-powered website builder · Logical Dot Tech",
    details: ["Built automated geo-targeted website generation, reusable components and AI-generated content.", "Implemented Redis caching, Bull queues and background workers; enabled one-click deployments to VPS and cPanel."],
    tech: ["Node.js", "Next.js", "React.js", "OpenAI API", "Redis", "Bull"],
  },
  {
    title: "UK Pride",
    description: "ID card creation platform",
    details: ["Developed custom ID card templates, dynamic form fields, bulk spreadsheet uploads and order placement."],
    tech: ["Node.js", "MongoDB", "Socket.io", "React.js"],
  },
  {
    title: "Black Girl Stylist",
    description: "Salon booking application",
    details: ["Built appointment booking workflows with real-time slot booking and Stripe payment integration."],
    tech: ["Node.js", "MySQL", "Stripe"],
  },
  {
    title: "Catch Me (If You Can)",
    description: "Real-time multiplayer gaming application",
    details: ["Implemented multiplayer game workflows, coin-based participation and reward logic."],
    tech: ["Node.js", "MySQL", "Socket.io"],
  },
];

const ProjectCard = ({ project }: { project: Project }) => (
  <motion.article whileHover={{ y: -4 }} className="flex flex-col h-full p-6 md:p-7 rounded-xl bg-background border border-border hover:border-primary/30 transition-colors">
    <h3 className="font-mono text-xl font-semibold text-foreground mb-2">{project.title}</h3>
    <p className="font-mono text-xs text-primary mb-5">{project.description}</p>
    <ul className="space-y-2 mb-5 text-sm text-muted-foreground leading-relaxed list-disc pl-4">
      {project.details.map(detail => <li key={detail}>{detail}</li>)}
    </ul>
    {project.tech && <div className="flex flex-wrap gap-2 mb-5">
      {project.tech.map(t => <span key={t} className="px-2 py-1 rounded text-xs font-mono bg-primary/10 text-primary border border-primary/20">{t}</span>)}
    </div>}
    {project.link && <a href={project.link} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-2 font-mono text-sm font-medium text-primary hover:underline w-fit">
      Visit {project.title} <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
    </a>}
  </motion.article>
);

const ProjectsSection = () => (
  <section id="projects" className="py-20 bg-card/50">
    <div className="container mx-auto px-6">
      <h2 className="font-mono text-3xl md:text-4xl font-bold text-foreground mb-10">Selected <span className="text-gradient">Projects</span></h2>
      <h3 className="flex items-center gap-2 font-mono text-lg font-semibold text-foreground mb-5"><Globe className="w-5 h-5 text-primary" aria-hidden="true" /> Independent products</h3>
      <div className="grid md:grid-cols-2 gap-6 mb-12">
        {independent.map(project => <ProjectCard key={project.title} project={project} />)}
      </div>
      <h3 className="flex items-center gap-2 font-mono text-lg font-semibold text-foreground mb-5"><Briefcase className="w-5 h-5 text-primary" aria-hidden="true" /> Professional projects</h3>
      <div className="grid md:grid-cols-2 gap-6">
        {professional.map(project => <ProjectCard key={project.title} project={project} />)}
      </div>
      <p className="mt-6 text-sm text-muted-foreground">Client projects are presented as technical case summaries; live links are included only for independent public products.</p>
    </div>
  </section>
);
export default ProjectsSection;
