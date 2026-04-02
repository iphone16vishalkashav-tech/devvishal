import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import BlogSection from "@/components/BlogSection";

const BlogPage = () => (
  <div className="min-h-screen bg-background">
    <Helmet>
      <title>Blog | Vishal Kashav — Node.js, AWS, Backend Engineering Articles</title>
      <meta name="description" content="Read articles on Node.js development, AWS deployment, MERN stack, REST API design, and backend engineering best practices by Vishal Kashav." />
      <link rel="canonical" href="https://devvishal.lovable.app/blog" />
    </Helmet>
    <Navbar />
    <div className="pt-20">
      <BlogSection />
    </div>
    <footer className="py-8 border-t border-border text-center">
      <p className="font-mono text-xs text-muted-foreground">© 2026 Vishal Kashav. Built with passion.</p>
    </footer>
  </div>
);

export default BlogPage;
