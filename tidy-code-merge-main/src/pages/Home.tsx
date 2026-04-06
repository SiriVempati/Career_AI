import { Link } from "react-router-dom";
import { ArrowRight, FileText, Briefcase, Sparkles, MessageSquare, Globe, Shield } from "lucide-react";

const features = [
  { icon: FileText, title: "AI Resume Builder", description: "Create ATS-optimized resumes with AI-powered bullet points and real-time scoring." },
  { icon: Globe, title: "Portfolio Generator", description: "Generate a stunning personal website from your profile data in seconds." },
  { icon: Briefcase, title: "Job & Internship Portal", description: "Discover opportunities tailored to your skills with smart search and one-click apply." },
  { icon: MessageSquare, title: "AI Career Coach", description: "Get personalized career guidance, interview prep, and skill recommendations." },
  { icon: Shield, title: "LinkedIn-Style Profile", description: "Build a professional profile with posts, achievements, and a public URL." },
  { icon: Sparkles, title: "Smart Recommendations", description: "AI-driven job matches and skill gap analysis to accelerate your career." },
];

const Home = () => {
  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden gradient-hero">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/20 blur-[120px]" />
          <div className="absolute right-1/4 bottom-1/4 h-72 w-72 rounded-full bg-accent/15 blur-[100px]" />
        </div>
        <div className="container relative py-24 md:py-36">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-primary animate-fade-in">
              <Sparkles className="h-3.5 w-3.5" /> AI-Powered Career Platform
            </div>
            <h1 className="mb-6 font-display text-4xl font-bold leading-tight tracking-tight md:text-6xl animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Build Your Career with <span className="text-gradient">Artificial Intelligence</span>
            </h1>
            <p className="mb-10 text-lg text-muted-foreground md:text-xl animate-fade-in" style={{ animationDelay: "0.2s" }}>
              Create ATS-beating resumes, generate portfolios, find jobs, and get AI career coaching — all in one platform.
            </p>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <Link to="/login" className="gradient-primary inline-flex items-center gap-2 rounded-xl px-8 py-3.5 text-base font-semibold text-primary-foreground shadow-glow transition-all hover:opacity-90 hover:scale-105">
                Start Free <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/jobs" className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary px-8 py-3.5 text-base font-semibold text-secondary-foreground transition-all hover:bg-secondary/80">
                Browse Jobs
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="container">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <h2 className="mb-4 font-display text-3xl font-bold md:text-4xl">
              Everything You Need to <span className="text-gradient-accent">Land Your Dream Job</span>
            </h2>
            <p className="text-muted-foreground">From resume building to career coaching, our AI handles the heavy lifting.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="group rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-glow animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl gradient-primary">
                    <Icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h3 className="mb-2 font-display text-lg font-semibold">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-24">
        <div className="container">
          <div className="mx-auto max-w-2xl rounded-2xl border border-primary/20 gradient-card p-12 text-center shadow-glow">
            <h2 className="mb-4 font-display text-3xl font-bold">Ready to Accelerate Your Career?</h2>
            <p className="mb-8 text-muted-foreground">Join thousands of professionals using AI to land better opportunities.</p>
            <Link to="/login" className="gradient-primary inline-flex items-center gap-2 rounded-xl px-8 py-3.5 text-base font-semibold text-primary-foreground transition-all hover:opacity-90">
              Get Started Free <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <div className="container flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm text-muted-foreground">© 2026 CareerAI. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="#" className="hover:text-foreground transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
