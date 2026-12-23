import { motion } from "framer-motion";
import { Server, Cloud, Database, GraduationCap } from "lucide-react";

const strengths = [
  { icon: Server, title: "Backend engineering", description: "REST APIs, real-time applications and AI-powered SaaS." },
  { icon: Database, title: "Data & performance", description: "MongoDB, MySQL, Redis caching and query optimization." },
  { icon: Cloud, title: "Production ownership", description: "AWS, Linux, CI/CD, VPS infrastructure and deployments." },
  { icon: GraduationCap, title: "Education", description: "Diploma in Computer Engineering, 2016–2019 · Dr. B. R. Ambedkar Government Polytechnic, Ambota." },
];

const AboutSection = () => (
  <section id="about" className="py-20">
    <div className="container mx-auto px-6">
      <h2 className="font-mono text-3xl md:text-4xl font-bold text-foreground mb-10">About <span className="text-gradient">Me</span></h2>
      <div className="grid lg:grid-cols-2 gap-10 items-start">
        <div className="space-y-5 text-muted-foreground font-body leading-relaxed">
          <p>I'm a Backend Software Engineer based in Una, Himachal Pradesh, with nearly 5 years of professional experience building scalable REST APIs, real-time applications and AI-powered SaaS platforms.</p>
          <p>I specialize in Node.js, Express.js, MongoDB, MySQL, Redis and asynchronous job processing. I also manage cloud infrastructure and production deployments, with hands-on experience in AWS, Linux, Nginx and CI/CD.</p>
          <p>I'm looking for a long-term, full-time backend engineering role. I'm available to join immediately and open to remote roles across India or hybrid opportunities in Mohali, Chandigarh and Himachal Pradesh.</p>
          <p className="text-sm"><strong className="text-foreground">Languages:</strong> English, Hindi and Punjabi.</p>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {strengths.map(({icon: Icon, title, description}) => (
            <motion.div key={title} whileHover={{ y: -3 }} className="p-5 rounded-xl bg-card border border-border">
              <Icon className="w-6 h-6 text-primary mb-3" aria-hidden="true" />
              <h3 className="font-mono text-base font-semibold text-foreground mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
export default AboutSection;
