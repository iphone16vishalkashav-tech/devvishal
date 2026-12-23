import { Briefcase, Download, Mail, MapPin } from "lucide-react";

const FreelanceSection = () => (
  <section id="availability" className="py-20 bg-card/50">
    <div className="container mx-auto px-6">
      <div className="rounded-xl bg-background border border-border p-7 md:p-12 max-w-4xl mx-auto">
        <h2 className="font-mono text-3xl md:text-4xl font-bold text-foreground mb-4">Open to <span className="text-gradient">Opportunities</span></h2>
        <p className="text-muted-foreground leading-relaxed mb-6">I'm seeking a permanent, full-time Backend Software Engineer or Node.js Developer role where I can contribute to reliable APIs, scalable systems and production infrastructure.</p>
        <div className="grid sm:grid-cols-2 gap-4 mb-8 text-sm text-muted-foreground">
          <div className="flex gap-2 items-start"><Briefcase className="w-5 h-5 text-primary shrink-0" aria-hidden="true" /><span>Available immediately · Day-shift roles</span></div>
          <div className="flex gap-2 items-start"><MapPin className="w-5 h-5 text-primary shrink-0" aria-hidden="true" /><span>Remote India · Hybrid Mohali, Chandigarh and Himachal Pradesh</span></div>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href="mailto:cqlsysvishal@gmail.com" className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-primary text-primary-foreground font-mono text-sm font-semibold"><Mail className="w-4 h-4" aria-hidden="true" /> Contact me</a>
          <a href="/Vishal_Kashav_Resume.pdf" download className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-border text-foreground font-mono text-sm font-semibold hover:border-primary/40"><Download className="w-4 h-4" aria-hidden="true" /> Download resume</a>
        </div>
      </div>
    </div>
  </section>
);
export default FreelanceSection;
