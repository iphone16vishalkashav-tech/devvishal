import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import { blogContent } from "@/data/blogContent";

const BlogPost = () => {
  const { slug } = useParams();
  const post = slug ? blogContent[slug] : null;

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-6 pt-32 text-center">
          <h1 className="font-mono text-3xl font-bold text-foreground mb-4">Post Not Found</h1>
          <Link to="/blog" className="text-primary font-mono hover:underline">← Back to Blog</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{post.title} | Vishal Kashav Blog</title>
        <meta name="description" content={post.content.replace(/<[^>]+>/g, '').replace(/[#*\n]/g, ' ').trim().slice(0, 155)} />
        <link rel="canonical" href={`https://devvishal.lovable.app/blog/${slug}`} />
        <meta property="og:title" content={post.title} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://devvishal.lovable.app/blog/${slug}`} />
        <meta name="author" content="Vishal Kashav" />
        <meta property="article:published_time" content={post.date} />
        <meta property="article:tag" content={post.tags.join(', ')} />
      </Helmet>
      <Navbar />
      <article className="container mx-auto px-6 pt-32 pb-20 max-w-3xl">
        <Link to="/blog" className="inline-flex items-center gap-2 text-primary font-mono text-sm mb-8 hover:gap-3 transition-all">
          <ArrowLeft className="w-4 h-4" /> Back to articles
        </Link>

        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map((t) => (
            <span key={t} className="px-2 py-0.5 rounded text-xs font-mono bg-primary/10 text-primary border border-primary/20">
              {t}
            </span>
          ))}
        </div>

        <h1 className="font-mono text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
          {post.title}
        </h1>

        <div className="flex items-center gap-4 text-sm text-muted-foreground font-mono mb-12">
          <span>{new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
          <span className="text-primary">·</span>
          <span>{post.readTime}</span>
          <span className="text-primary">·</span>
          <span>By Vishal Kashav</span>
        </div>

        <div
          className="prose prose-invert prose-sm max-w-none
            prose-headings:font-mono prose-headings:text-foreground
            prose-h2:text-xl prose-h2:mt-10 prose-h2:mb-4
            prose-h3:text-lg prose-h3:mt-6 prose-h3:mb-2
            prose-p:text-muted-foreground prose-p:leading-relaxed
            prose-strong:text-foreground
            prose-li:text-muted-foreground
            prose-a:text-primary prose-a:no-underline hover:prose-a:underline
            prose-code:text-primary prose-code:bg-primary/10 prose-code:px-1 prose-code:rounded
            prose-table:border-collapse prose-th:border prose-th:border-border prose-th:px-4 prose-th:py-2 prose-th:bg-card prose-th:text-foreground prose-th:font-mono prose-th:text-sm
            prose-td:border prose-td:border-border prose-td:px-4 prose-td:py-2 prose-td:text-muted-foreground prose-td:text-sm"
          dangerouslySetInnerHTML={{
            __html: post.content
              .replace(/\|(.+)\|/gm, (match) => {
                const rows = match.trim().split('\n').filter(r => r.trim());
                if (rows.length < 2) return match;
                const headers = rows[0].split('|').filter(c => c.trim());
                const dataRows = rows.slice(2); // skip separator row
                let table = '<table><thead><tr>';
                headers.forEach(h => { table += `<th>${h.trim()}</th>`; });
                table += '</tr></thead><tbody>';
                dataRows.forEach(row => {
                  const cells = row.split('|').filter(c => c.trim());
                  table += '<tr>';
                  cells.forEach(c => { table += `<td>${c.trim()}</td>`; });
                  table += '</tr>';
                });
                table += '</tbody></table>';
                return table;
              })
              .replace(/^## (.*$)/gm, '<h2>$1</h2>')
              .replace(/^### (.*$)/gm, '<h3>$1</h3>')
              .replace(/^\*\*(.*?)\*\*/gm, '<strong>$1</strong>')
              .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
              .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
              .replace(/^- (.*$)/gm, '<li>$1</li>')
              .replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>')
              .replace(/^(?!<[hula\/?t])(.*\S.*)$/gm, '<p>$1</p>')
              .replace(/^\d+\. (.*$)/gm, '<li>$1</li>')
          }}
        />

        {/* CTA */}
        <div className="mt-16 p-8 rounded-xl bg-card border border-border text-center">
          <h3 className="font-mono text-xl font-bold text-foreground mb-2">Need a Senior Node.js Developer?</h3>
          <p className="text-sm text-muted-foreground mb-6">I'm available for freelance and full-time opportunities.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/contact" className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-mono text-sm font-semibold hover:shadow-[var(--glow-primary)] transition-shadow">
              Get in Touch
            </Link>
            <a href="https://www.fiverr.com/vishalxvibe/" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-lg border border-primary/40 text-primary font-mono text-sm font-semibold hover:bg-primary/10 transition-colors">
              Hire on Fiverr
            </a>
          </div>
        </div>
      </article>

      <footer className="py-8 border-t border-border text-center">
        <p className="font-mono text-xs text-muted-foreground">
          © 2026 Vishal Kashav. Built with passion.
        </p>
      </footer>
    </div>
  );
};

export default BlogPost;
