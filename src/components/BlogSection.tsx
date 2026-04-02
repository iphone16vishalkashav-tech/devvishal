import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

const blogPosts = [
  {
    slug: "best-nodejs-developer-india",
    title: "Why Hire a Senior Node.js Developer in 2026?",
    excerpt: "Discover the top qualities to look for in a Node.js backend engineer — from scalable API design to DevOps expertise and real-time systems.",
    date: "2026-03-28",
    readTime: "8 min read",
    tags: ["Node.js", "Hiring", "Backend"],
  },
  {
    slug: "fyntools-free-online-tools",
    title: "FynTools: 90+ Free Online Tools for Developers & Businesses",
    excerpt: "Discover FynTools — a comprehensive suite of 90+ free tools including calculators, converters, generators, and SEO utilities used by 100K+ users worldwide.",
    date: "2026-03-25",
    readTime: "10 min read",
    tags: ["FynTools", "Productivity", "Free Tools"],
  },
  {
    slug: "namezivo-ai-domain-name-generator",
    title: "Namezivo: AI-Powered Domain Name Generator vs Competitors",
    excerpt: "How Namezivo uses AI to generate creative domain names with instant availability checking. Compare with Nameboy, LeanDomainSearch, and more.",
    date: "2026-03-22",
    readTime: "8 min read",
    tags: ["Namezivo", "AI", "Domains"],
  },
  {
    slug: "what-is-nodejs",
    title: "What is Node.js? A Complete Guide for Beginners",
    excerpt: "Learn what Node.js is, why it's the #1 choice for backend development, and how it powers real-time apps, APIs, and microservices at scale.",
    date: "2026-03-20",
    readTime: "10 min read",
    tags: ["Node.js", "Guide", "JavaScript"],
  },
  {
    slug: "nodejs-vs-python-backend",
    title: "Node.js vs Python: Which is Better for Backend?",
    excerpt: "An in-depth comparison of Node.js and Python for building scalable web applications, REST APIs, and microservices in 2026.",
    date: "2026-03-15",
    readTime: "7 min read",
    tags: ["Node.js", "Python", "Comparison"],
  },
  {
    slug: "build-scalable-apis-nodejs",
    title: "How to Build Scalable REST APIs with Node.js & Express",
    excerpt: "Step-by-step guide on designing production-ready APIs with Express.js, including authentication, rate limiting, and caching with Redis.",
    date: "2026-03-10",
    readTime: "12 min read",
    tags: ["API", "Express.js", "Redis"],
  },
  {
    slug: "aws-deployment-nodejs",
    title: "Deploying Node.js Apps on AWS EC2: Complete DevOps Guide",
    excerpt: "Learn how to deploy, scale, and monitor your Node.js applications on AWS with Nginx, PM2, and CI/CD pipelines.",
    date: "2026-03-05",
    readTime: "9 min read",
    tags: ["AWS", "DevOps", "Deployment"],
  },
  {
    slug: "mern-stack-development-guide",
    title: "The Ultimate MERN Stack Development Guide 2026",
    excerpt: "Everything you need to know about building full-stack applications with MongoDB, Express, React, and Node.js — from architecture to deployment.",
    date: "2026-02-28",
    readTime: "15 min read",
    tags: ["MERN", "Full Stack", "MongoDB"],
  },
];

const BlogSection = () => {
  return (
    <section id="blog" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="font-mono text-primary text-sm mb-2">{'// blog'}</p>
          <h2 className="font-mono text-3xl md:text-4xl font-bold text-foreground">
            Latest <span className="text-gradient">Articles</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl">
            Insights on Node.js, backend architecture, AWS, and modern web development from a senior engineer's perspective.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post, i) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -5 }}
            >
              <Link
                to={`/blog/${post.slug}`}
                className="block h-full p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300 group"
              >
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3 font-mono">
                  <Calendar className="w-3 h-3" />
                  {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  <span className="text-primary">·</span>
                  {post.readTime}
                </div>
                <h3 className="font-mono text-base font-semibold text-foreground mb-2 group-hover:text-primary transition-colors leading-snug">
                  {post.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{post.excerpt}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary border border-primary/20">
                      {t}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-mono text-primary group-hover:gap-2 transition-all">
                  Read more <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
