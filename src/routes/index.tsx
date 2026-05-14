import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Brain, Code2, Database, Github, Linkedin, Mail, Phone,
  ArrowRight, Award, Sparkles, Cpu, Eye, MessageSquare,
  CheckCircle2, ExternalLink, MapPin
} from "lucide-react";
import heroPortrait from "@/assets/hero-portrait.jpg";

export const Route = createFileRoute("/")({
  component: PortfolioPage,
  head: () => ({
    meta: [
      { title: "Sonam Zangmo — AI Developer & Full-Stack Engineer" },
      { name: "description", content: "Portfolio of Sonam Zangmo, AI Developer specializing in computer vision, machine learning, and intelligent systems." },
    ],
  }),
});

const skills = {
  "AI / ML": ["Python", "Computer Vision", "YOLO", "NLP", "Sentence-BERT", "Data Analysis"],
  "Frontend": ["React", "JavaScript", "HTML / CSS", "Tailwind", "Figma"],
  "Backend": ["Node.js", "MongoDB", "MySQL", "REST APIs", "Git / GitHub"],
};

const projects = [
  {
    title: "SmartSort",
    tag: "AI / Computer Vision",
    period: "Feb — Jun 2025",
    description: "AI-powered waste classification system using YOLO. Real-time detection across 7 recycling categories with ~90% accuracy.",
    stack: ["YOLO", "Python", "React", "OpenCV"],
  },
  {
    title: "Curriculum Gap Analyzer",
    tag: "NLP",
    period: "Aug — Nov 2025",
    description: "Detects learning gaps by comparing student work with curriculum content. Sentence-BERT + TF-IDF + RAKE for semantic similarity, 96% accuracy.",
    stack: ["Sentence-BERT", "TF-IDF", "Python", "React"],
  },
  {
    title: "Zhidhay",
    tag: "Full-Stack · Award Winner",
    period: "Mar 2025",
    description: "Rental property management platform — Top 3 at National Startup Weekend 2025. Streamlines rent collection, maintenance and tenant move-ins.",
    stack: ["Node.js", "MongoDB", "React"],
  },
];

const achievements = [
  { year: "2025", title: "National Startup Weekend — Top 3", body: "Co-built Zhidhay, a rental property management platform that streamlines operations for medium-scale owners." },
  { year: "2024", title: "Finalist — DevForge Dragon's Lair", body: "Pitched Telemenjong, a telemedicine concept for remote consultations and improved healthcare access." },
];

const certifications = [
  { title: "Google Data Analytics Professional Certificate", issuer: "Coursera", year: "2026" },
  { title: "Google UX Design Professional Certificate", issuer: "Coursera", year: "2026" },
  { title: "AWS Academy Cloud Foundations", issuer: "AWS Academy", year: "2024" },
];

function PortfolioPage() {
  return (
    <div className="min-h-screen">
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Certifications />
      <Contact />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border/50">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold">
          <span className="size-8 rounded-lg bg-primary grid place-items-center glow-crimson">
            <Brain className="size-4 text-primary-foreground" />
          </span>
          Sonam<span className="text-primary">.</span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#about" className="hover:text-foreground transition-colors">About</a>
          <a href="#skills" className="hover:text-foreground transition-colors">Skills</a>
          <a href="#projects" className="hover:text-foreground transition-colors">Projects</a>
          <a href="#experience" className="hover:text-foreground transition-colors">Experience</a>
          <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
        </nav>
        <a href="#contact" className="hidden sm:inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity glow-crimson">
          Hire me <ArrowRight className="size-4" />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-glow)" }} />
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div className="animate-fade-up">
          <p className="eyebrow mb-5">AI Developer · Bhutan</p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold uppercase leading-[0.95]">
            Sonam <br />
            <span className="text-gradient-crimson">Zangmo</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
            AI Developer & Full-Stack Engineer specializing in
            <span className="text-foreground"> computer vision</span>,
            <span className="text-foreground"> machine learning</span>, and
            <span className="text-foreground"> intelligent systems</span>.
            Building meaningful solutions with code and curiosity.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground glow-crimson hover:opacity-90 transition">
              View my work <ArrowRight className="size-4" />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold hover:bg-surface transition">
              Get in touch
            </a>
          </div>
          <div className="mt-10 flex items-center gap-5 text-muted-foreground">
            <a href="https://www.linkedin.com/in/sonamzangmoo" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors"><Linkedin className="size-5" /></a>
            <a href="mailto:szangmo806@gmail.com" className="hover:text-primary transition-colors"><Mail className="size-5" /></a>
            <a href="#" className="hover:text-primary transition-colors"><Github className="size-5" /></a>
            <span className="h-px w-12 bg-border" />
            <span className="text-xs flex items-center gap-1.5"><MapPin className="size-3.5" /> Thimphu, Bhutan</span>
          </div>
        </div>

        <div className="relative animate-fade-up" style={{ animationDelay: "0.15s" }}>
          <div className="absolute -inset-6 rounded-3xl" style={{ background: "var(--gradient-crimson)" }} />
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden card-elevated border border-border">
            <img
              src={heroPortrait}
              alt="Sonam Zangmo, AI Developer"
              width={896}
              height={1152}
              className="size-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
              <div>
                <p className="text-xs eyebrow">Currently</p>
                <p className="font-display text-xl font-bold">BSc CS · GCIT '26</p>
              </div>
              <span className="size-3 rounded-full bg-primary animate-pulse-glow" />
            </div>
          </div>
          <FloatingStat />
        </div>
      </div>
    </section>
  );
}

function FloatingStat() {
  return (
    <div className="hidden md:block absolute -left-10 top-12 card-elevated rounded-2xl p-5 border border-border w-48">
      <p className="font-display text-4xl font-bold">10+</p>
      <p className="text-xs text-muted-foreground mt-1">Projects shipped across AI, web & data</p>
      <div className="mt-3 flex items-center gap-1.5 text-xs text-primary">
        <Sparkles className="size-3" /> Actively building
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-3 gap-10">
        <div>
          <p className="eyebrow mb-3">About me</p>
          <h2 className="text-4xl font-bold uppercase">
            Curiosity meets <span className="text-gradient-crimson">computation</span>
          </h2>
        </div>
        <div className="lg:col-span-2 space-y-5 text-muted-foreground leading-relaxed text-lg">
          <p>
            I'm a final-year <span className="text-foreground">BSc Computer Science</span> student at Gyalpozhing College of Information Technology, focused on artificial intelligence, computer vision, and intelligent system design.
          </p>
          <p>
            My work sits at the intersection of <span className="text-foreground">research and product</span> — training deep learning models, designing thoughtful user experiences, and shipping full-stack apps end-to-end. Recent highlights include training a YOLO model for real-time waste classification and building an NLP-driven curriculum gap analyzer with 96% accuracy.
          </p>
          <div className="grid sm:grid-cols-3 gap-4 pt-4">
            {[
              { icon: Cpu, label: "AI / ML" },
              { icon: Eye, label: "Computer Vision" },
              { icon: MessageSquare, label: "NLP" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="card-elevated rounded-xl p-4 border border-border flex items-center gap-3">
                <div className="size-10 rounded-lg bg-primary/15 grid place-items-center text-primary">
                  <Icon className="size-5" />
                </div>
                <span className="font-semibold text-foreground">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="py-24 border-y border-border/50">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="eyebrow mb-3">Tech stack</p>
          <h2 className="text-4xl font-bold uppercase">Tools I build with</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {Object.entries(skills).map(([category, items], i) => (
            <div key={category} className="card-elevated rounded-2xl p-6 border border-border hover:border-primary/40 transition-colors">
              <div className="flex items-center gap-3 mb-5">
                <div className="size-10 rounded-lg bg-primary grid place-items-center text-primary-foreground glow-crimson">
                  {i === 0 ? <Brain className="size-5" /> : i === 1 ? <Code2 className="size-5" /> : <Database className="size-5" />}
                </div>
                <h3 className="font-display text-xl font-bold">{category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((s) => (
                  <span key={s} className="text-xs px-3 py-1.5 rounded-full bg-surface border border-border text-muted-foreground">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
          <div>
            <p className="eyebrow mb-3">Selected work</p>
            <h2 className="text-4xl font-bold uppercase">Recent <span className="text-gradient-crimson">projects</span></h2>
          </div>
          <p className="text-muted-foreground max-w-md">From AI research prototypes to full-stack platforms — a snapshot of what I've been building.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <article key={p.title} className="group card-elevated rounded-2xl p-6 border border-border hover:border-primary/50 transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-glow)]">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs eyebrow">{p.tag}</span>
                <ExternalLink className="size-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <h3 className="font-display text-2xl font-bold mb-2">{p.title}</h3>
              <p className="text-xs text-muted-foreground mb-4">{p.period}</p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">{p.description}</p>
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border">
                {p.stack.map((t) => (
                  <span key={t} className="text-[11px] px-2 py-1 rounded bg-primary/10 text-primary font-medium">{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="py-24 border-y border-border/50">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12">
        <div>
          <p className="eyebrow mb-3">Achievements</p>
          <h2 className="text-4xl font-bold uppercase mb-8">
            Recognized for <span className="text-gradient-crimson">impact</span>
          </h2>
          <div className="space-y-4">
            {achievements.map((a) => (
              <div key={a.title} className="card-elevated rounded-xl p-5 border border-border">
                <div className="flex items-start gap-4">
                  <Award className="size-6 text-primary shrink-0 mt-0.5" />
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className="font-bold">{a.title}</h4>
                      <span className="text-xs text-muted-foreground">{a.year}</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{a.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="eyebrow mb-3">Education</p>
          <h2 className="text-4xl font-bold uppercase mb-8">Academic <span className="text-gradient-crimson">journey</span></h2>
          <div className="card-elevated rounded-2xl p-6 border border-border">
            <p className="text-xs eyebrow mb-2">Aug 2022 — Jun 2026</p>
            <h3 className="font-display text-2xl font-bold">BSc in Computer Science</h3>
            <p className="text-muted-foreground text-sm mb-5">Gyalpozhing College of Information Technology</p>
            <div className="space-y-2">
              {[
                "Artificial Intelligence & Machine Learning",
                "Advanced Deep Learning",
                "Natural Language Processing",
                "Data Analytics & Visualization",
                "Modern Database Design",
                "Front End Web Development",
              ].map((c) => (
                <div key={c} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 className="size-4 text-primary shrink-0" /> {c}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="eyebrow mb-3">Certifications</p>
          <h2 className="text-4xl font-bold uppercase">Verified <span className="text-gradient-crimson">credentials</span></h2>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {certifications.map((c) => (
            <div key={c.title} className="card-elevated rounded-2xl p-6 border border-border hover:border-primary/40 transition-colors">
              <Award className="size-8 text-primary mb-4" />
              <h3 className="font-bold leading-snug mb-2">{c.title}</h3>
              <p className="text-sm text-muted-foreground">{c.issuer} · {c.year}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="py-24 border-t border-border/50">
      <div className="mx-auto max-w-5xl px-6">
        <div className="card-elevated rounded-3xl p-8 sm:p-12 border border-border relative overflow-hidden">
          <div className="absolute -top-20 -right-20 size-64 rounded-full" style={{ background: "var(--gradient-crimson)" }} />
          <div className="relative grid md:grid-cols-2 gap-10 items-start">
            <div>
              <p className="eyebrow mb-3">Let's connect</p>
              <h2 className="text-4xl font-bold uppercase mb-4">Have a project <br /><span className="text-gradient-crimson">in mind?</span></h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Open to internships, collaborations and AI engineering roles. Drop a message and I'll get back within 24 hours.
              </p>
              <div className="space-y-3 text-sm">
                <a href="mailto:szangmo806@gmail.com" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                  <Mail className="size-4 text-primary" /> szangmo806@gmail.com
                </a>
                <a href="tel:+97517511575" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                  <Phone className="size-4 text-primary" /> +975 17511575
                </a>
                <a href="https://www.linkedin.com/in/sonamzangmoo" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                  <Linkedin className="size-4 text-primary" /> linkedin.com/in/sonamzangmoo
                </a>
              </div>
            </div>
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="space-y-4"
            >
              <input required placeholder="Your name" className="w-full rounded-xl bg-input border border-border px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" />
              <input required type="email" placeholder="Email address" className="w-full rounded-xl bg-input border border-border px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" />
              <textarea required rows={4} placeholder="Tell me about your project…" className="w-full rounded-xl bg-input border border-border px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors resize-none" />
              <button type="submit" className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground glow-crimson hover:opacity-90 transition">
                {sent ? <>Message sent <CheckCircle2 className="size-4" /></> : <>Send message <ArrowRight className="size-4" /></>}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-10 border-t border-border/50">
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between flex-wrap gap-4 text-sm text-muted-foreground">
        <p>© 2026 Sonam Zangmo. Built with care in Bhutan.</p>
        <div className="flex items-center gap-5">
          <a href="https://www.linkedin.com/in/sonamzangmoo" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors"><Linkedin className="size-4" /></a>
          <a href="mailto:szangmo806@gmail.com" className="hover:text-primary transition-colors"><Mail className="size-4" /></a>
          <a href="#" className="hover:text-primary transition-colors"><Github className="size-4" /></a>
        </div>
      </div>
    </footer>
  );
}
