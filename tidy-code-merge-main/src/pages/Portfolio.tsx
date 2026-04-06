import { useState } from "react";
import { Globe, Sparkles, Eye, Code, Palette, ExternalLink, Sun, Moon, Layout, Layers, Briefcase, Mail, Github, Linkedin, Twitter, Plus, Trash2, Image, Type, PaintBucket, Download } from "lucide-react";
import { downloadPDF } from "@/lib/pdf";

const templates = [
  { id: "minimal", name: "Minimal", description: "Clean and simple, focus on content", preview: "bg-background" },
  { id: "creative", name: "Creative", description: "Bold colors with dynamic layout", preview: "gradient-accent" },
  { id: "developer", name: "Developer", description: "Code-focused with dark theme", preview: "bg-secondary" },
  { id: "elegant", name: "Elegant", description: "Sophisticated with subtle gradients", preview: "gradient-primary" },
  { id: "modern", name: "Modern", description: "Contemporary with card-based layout", preview: "gradient-card" },
  { id: "bold", name: "Bold", description: "High contrast with strong typography", preview: "bg-card" },
];

const fontOptions = [
  { id: "grotesk", name: "Space Grotesk", family: "'Space Grotesk'" },
  { id: "inter", name: "Inter", family: "'Inter'" },
  { id: "serif", name: "Georgia", family: "Georgia, serif" },
  { id: "mono", name: "Monospace", family: "'Courier New', monospace" },
];

const colorSchemes = [
  { id: "blue", name: "Ocean Blue", primary: "hsl(217 91% 60%)", accent: "hsl(38 92% 55%)" },
  { id: "green", name: "Forest Green", primary: "hsl(142 76% 45%)", accent: "hsl(45 93% 58%)" },
  { id: "purple", name: "Royal Purple", primary: "hsl(270 76% 60%)", accent: "hsl(330 80% 60%)" },
  { id: "orange", name: "Sunset Orange", primary: "hsl(25 95% 53%)", accent: "hsl(45 93% 58%)" },
  { id: "teal", name: "Teal", primary: "hsl(175 72% 45%)", accent: "hsl(200 80% 55%)" },
];

interface PortfolioProject {
  id: string;
  name: string;
  description: string;
  tags: string;
  link: string;
}

interface SocialLink {
  id: string;
  platform: string;
  url: string;
}

const Portfolio = () => {
  const [selectedTemplate, setSelectedTemplate] = useState("minimal");
  const [selectedFont, setSelectedFont] = useState("grotesk");
  const [selectedColor, setSelectedColor] = useState("blue");
  const [headline, setHeadline] = useState("Full-Stack Developer");
  const [bio, setBio] = useState("I build beautiful, performant web applications that solve real problems.");
  const [aboutMe, setAboutMe] = useState("With 5+ years of experience in web development, I specialize in creating responsive, accessible, and performant applications. I'm passionate about clean code and great user experiences.");
  const [isPreview, setIsPreview] = useState(false);
  const [isDarkPreview, setIsDarkPreview] = useState(true);
  const [activeTab, setActiveTab] = useState("content");
  const [showContactForm, setShowContactForm] = useState(true);

  const [projects, setProjects] = useState<PortfolioProject[]>([
    { id: "1", name: "E-commerce Platform", description: "A full-stack marketplace with payment integration, real-time inventory, and admin dashboard.", tags: "React, Node.js, Stripe", link: "https://example.com" },
    { id: "2", name: "Task Manager App", description: "Collaborative project management tool with drag-and-drop boards and real-time sync.", tags: "React, Firebase, Tailwind", link: "https://example.com" },
    { id: "3", name: "AI Chat Interface", description: "Conversational AI assistant with natural language processing and context awareness.", tags: "Python, OpenAI, React", link: "https://example.com" },
  ]);

  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([
    { id: "1", platform: "GitHub", url: "https://github.com/johndoe" },
    { id: "2", platform: "LinkedIn", url: "https://linkedin.com/in/johndoe" },
    { id: "3", platform: "Twitter", url: "https://twitter.com/johndoe" },
  ]);

  const [skills] = useState(["React", "TypeScript", "Node.js", "Python", "PostgreSQL", "AWS", "Docker", "GraphQL", "Figma", "Git"]);

  const addProject = () => setProjects([...projects, { id: Date.now().toString(), name: "", description: "", tags: "", link: "" }]);
  const removeProject = (id: string) => setProjects(projects.filter(p => p.id !== id));
  const addSocialLink = () => setSocialLinks([...socialLinks, { id: Date.now().toString(), platform: "", url: "" }]);
  const removeSocialLink = (id: string) => setSocialLinks(socialLinks.filter(s => s.id !== id));

  const inputClass = "w-full rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary";

  const currentColor = colorSchemes.find(c => c.id === selectedColor) || colorSchemes[0];
  const currentFont = fontOptions.find(f => f.id === selectedFont) || fontOptions[0];

  const getSocialIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case "github": return <Github className="h-4 w-4" />;
      case "linkedin": return <Linkedin className="h-4 w-4" />;
      case "twitter": return <Twitter className="h-4 w-4" />;
      default: return <Globe className="h-4 w-4" />;
    }
  };

  const tabs = [
    { id: "content", label: "Content", icon: Type },
    { id: "projects", label: "Projects", icon: Briefcase },
    { id: "design", label: "Design", icon: PaintBucket },
    { id: "social", label: "Social & Links", icon: Layers },
  ];

  return (
    <div className="container py-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold flex items-center gap-3">
            <Globe className="h-8 w-8 text-accent" /> Portfolio Generator
          </h1>
          <p className="mt-1 text-muted-foreground">Create a stunning personal website from your profile.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => setIsDarkPreview(!isDarkPreview)}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-3 py-2 text-sm font-medium transition-colors hover:bg-secondary/80">
            {isDarkPreview ? <Sun className="h-4 w-4 text-accent" /> : <Moon className="h-4 w-4 text-primary" />}
            {isDarkPreview ? "Light" : "Dark"}
          </button>
          <button onClick={() => setIsPreview(!isPreview)}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-4 py-2 text-sm font-medium transition-colors hover:bg-secondary/80">
            {isPreview ? <Code className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {isPreview ? "Edit" : "Preview"}
          </button>
          <button onClick={async () => {
            if (!isPreview) setIsPreview(true);
            await new Promise(r => setTimeout(r, 500));
            await downloadPDF("portfolio-preview", "My_Portfolio");
          }} className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-4 py-2 text-sm font-medium transition-colors hover:bg-secondary/80">
            <Download className="h-4 w-4" /> Download
          </button>
          <button className="gradient-accent inline-flex items-center gap-2 rounded-lg px-5 py-2 text-sm font-semibold text-accent-foreground transition-all hover:opacity-90">
            <ExternalLink className="h-4 w-4" /> Publish
          </button>
        </div>
      </div>

      {isPreview ? (
        /* ─── PREVIEW MODE ─── */
        <div id="portfolio-preview" className={`rounded-2xl border border-border overflow-hidden shadow-card ${isDarkPreview ? "bg-card text-card-foreground" : "bg-background text-foreground"}`}>
          {/* Hero */}
          <div className="relative overflow-hidden p-16 text-center" style={{ background: isDarkPreview ? `linear-gradient(180deg, hsl(222 47% 8%) 0%, hsl(222 47% 4%) 100%)` : `linear-gradient(180deg, hsl(220 20% 96%) 0%, hsl(220 20% 92%) 100%)` }}>
            <div className="absolute inset-0 opacity-20">
              <div className="absolute left-1/3 top-1/4 h-64 w-64 rounded-full blur-[80px]" style={{ background: currentColor.primary }} />
              <div className="absolute right-1/4 bottom-1/4 h-48 w-48 rounded-full blur-[60px]" style={{ background: currentColor.accent }} />
            </div>
            <div className="relative">
              <div className="mx-auto mb-4 h-24 w-24 rounded-full flex items-center justify-center text-3xl font-bold" style={{ background: currentColor.primary, color: isDarkPreview ? "#0f172a" : "#fff", fontFamily: currentFont.family }}>JD</div>
              <h2 className="text-4xl font-bold mb-2" style={{ fontFamily: currentFont.family }}>John Doe</h2>
              <p className="text-xl" style={{ color: currentColor.primary }}>{headline}</p>
              <p className={`mt-4 max-w-md mx-auto ${isDarkPreview ? "text-muted-foreground" : "text-muted-foreground"}`}>{bio}</p>
              <div className="mt-6 flex items-center justify-center gap-3">
                {socialLinks.map(link => link.platform && (
                  <a key={link.id} href={link.url} className="rounded-full p-2.5 transition-colors" style={{ background: `${currentColor.primary}20`, color: currentColor.primary }}>
                    {getSocialIcon(link.platform)}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* About */}
          <div className="p-12 border-b border-border">
            <h3 className="text-2xl font-semibold mb-4 text-center" style={{ fontFamily: currentFont.family }}>About Me</h3>
            <p className="max-w-2xl mx-auto text-center text-muted-foreground">{aboutMe}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {skills.map(skill => (
                <span key={skill} className="rounded-full px-3 py-1 text-xs font-medium" style={{ background: `${currentColor.primary}15`, color: currentColor.primary }}>{skill}</span>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div className="p-12">
            <h3 className="text-2xl font-semibold mb-6 text-center" style={{ fontFamily: currentFont.family }}>Projects</h3>
            <div className="grid gap-6 md:grid-cols-3">
              {projects.filter(p => p.name).map(project => (
                <div key={project.id} className={`rounded-xl border border-border p-6 transition-all hover:border-primary/30 ${isDarkPreview ? "bg-background" : "bg-card"}`}>
                  <div className="mb-4 h-32 rounded-lg flex items-center justify-center" style={{ background: `${currentColor.primary}10` }}>
                    <Code className="h-8 w-8" style={{ color: currentColor.primary }} />
                  </div>
                  <h4 className="font-semibold" style={{ fontFamily: currentFont.family }}>{project.name}</h4>
                  <p className="mt-1 text-sm text-muted-foreground">{project.description}</p>
                  {project.tags && (
                    <div className="mt-3 flex flex-wrap gap-1">
                      {project.tags.split(",").map((tag, i) => (
                        <span key={i} className="rounded-full px-2 py-0.5 text-[10px] font-medium" style={{ background: `${currentColor.accent}20`, color: currentColor.accent }}>{tag.trim()}</span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          {showContactForm && (
            <div className="p-12 border-t border-border text-center">
              <h3 className="text-2xl font-semibold mb-2" style={{ fontFamily: currentFont.family }}>Get In Touch</h3>
              <p className="text-muted-foreground mb-6">Have a project in mind? Let's work together.</p>
              <div className="max-w-md mx-auto space-y-3">
                <input placeholder="Your Name" className={`${inputClass} ${!isDarkPreview ? "bg-secondary/50" : ""}`} readOnly />
                <input placeholder="Your Email" className={`${inputClass} ${!isDarkPreview ? "bg-secondary/50" : ""}`} readOnly />
                <textarea placeholder="Your Message" rows={3} className={`${inputClass} resize-none ${!isDarkPreview ? "bg-secondary/50" : ""}`} readOnly />
                <button className="w-full rounded-lg px-5 py-2.5 text-sm font-semibold transition-all hover:opacity-90" style={{ background: currentColor.primary, color: isDarkPreview ? "#0f172a" : "#fff" }}>
                  <Mail className="h-4 w-4 inline mr-2" /> Send Message
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* ─── EDIT MODE ─── */
        <>
          {/* Tab Nav */}
          <div className="mb-6 flex flex-wrap gap-2">
            {tabs.map(t => (
              <button key={t.id} onClick={() => setActiveTab(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-all ${activeTab === t.id ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"}`}>
                <t.icon className="h-3.5 w-3.5" /> {t.label}
              </button>
            ))}
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">

              {/* Content Tab */}
              {activeTab === "content" && (
                <>
                  <div className="rounded-xl border border-border bg-card p-6 shadow-card animate-fade-in">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="font-display text-lg font-semibold">Hero Content</h2>
                      <button className="inline-flex items-center gap-1.5 rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20 transition-colors">
                        <Sparkles className="h-3 w-3" /> Auto-fill from Profile
                      </button>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="mb-1 block text-sm text-muted-foreground">Headline</label>
                        <input value={headline} onChange={(e) => setHeadline(e.target.value)} className={inputClass} />
                      </div>
                      <div>
                        <label className="mb-1 block text-sm text-muted-foreground">Bio</label>
                        <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={2} className={`${inputClass} resize-none`} />
                      </div>
                    </div>
                  </div>
                  <div className="rounded-xl border border-border bg-card p-6 shadow-card animate-fade-in">
                    <h2 className="font-display text-lg font-semibold mb-4">About Me</h2>
                    <textarea value={aboutMe} onChange={(e) => setAboutMe(e.target.value)} rows={4} className={`${inputClass} resize-none`} />
                  </div>
                  <div className="rounded-xl border border-border bg-card p-6 shadow-card animate-fade-in">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="font-display text-lg font-semibold">Settings</h2>
                    </div>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <div className={`relative h-6 w-11 rounded-full transition-colors ${showContactForm ? "bg-primary" : "bg-secondary"}`}
                        onClick={() => setShowContactForm(!showContactForm)}>
                        <div className={`absolute top-0.5 h-5 w-5 rounded-full bg-foreground transition-transform ${showContactForm ? "translate-x-5" : "translate-x-0.5"}`} />
                      </div>
                      <span className="text-sm">Show Contact Form</span>
                    </label>
                  </div>
                </>
              )}

              {/* Projects Tab */}
              {activeTab === "projects" && (
                <div className="rounded-xl border border-border bg-card p-6 shadow-card animate-fade-in">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-display text-lg font-semibold flex items-center gap-2"><Briefcase className="h-5 w-5 text-accent" /> Projects</h2>
                    <button onClick={addProject} className="inline-flex items-center gap-1.5 rounded-lg bg-secondary px-3 py-1.5 text-xs font-medium text-foreground hover:bg-secondary/80 transition-colors">
                      <Plus className="h-3 w-3" /> Add Project
                    </button>
                  </div>
                  <div className="space-y-4">
                    {projects.map((proj) => (
                      <div key={proj.id} className="rounded-lg border border-border bg-background p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="grid flex-1 gap-3 sm:grid-cols-2">
                            <input value={proj.name} onChange={(e) => setProjects(projects.map(x => x.id === proj.id ? { ...x, name: e.target.value } : x))} placeholder="Project Name" className={inputClass} />
                            <input value={proj.link} onChange={(e) => setProjects(projects.map(x => x.id === proj.id ? { ...x, link: e.target.value } : x))} placeholder="Live URL" className={inputClass} />
                          </div>
                          <button onClick={() => removeProject(proj.id)} className="ml-2 text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                        </div>
                        <textarea value={proj.description} onChange={(e) => setProjects(projects.map(x => x.id === proj.id ? { ...x, description: e.target.value } : x))}
                          placeholder="Project description..." rows={2} className={`${inputClass} resize-none mb-3`} />
                        <input value={proj.tags} onChange={(e) => setProjects(projects.map(x => x.id === proj.id ? { ...x, tags: e.target.value } : x))} placeholder="Tags (comma separated, e.g. React, Node.js)" className={inputClass} />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Design Tab */}
              {activeTab === "design" && (
                <>
                  <div className="rounded-xl border border-border bg-card p-6 shadow-card animate-fade-in">
                    <div className="flex items-center gap-2 mb-4">
                      <Palette className="h-5 w-5 text-accent" />
                      <h2 className="font-display text-lg font-semibold">Template</h2>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {templates.map(t => (
                        <button key={t.id} onClick={() => setSelectedTemplate(t.id)}
                          className={`rounded-lg border p-4 text-left transition-all ${selectedTemplate === t.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"}`}>
                          <div className={`mb-3 h-16 rounded-md ${t.preview}`} />
                          <p className="text-sm font-medium">{t.name}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{t.description}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-border bg-card p-6 shadow-card animate-fade-in">
                    <div className="flex items-center gap-2 mb-4">
                      <PaintBucket className="h-5 w-5 text-primary" />
                      <h2 className="font-display text-lg font-semibold">Color Scheme</h2>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {colorSchemes.map(c => (
                        <button key={c.id} onClick={() => setSelectedColor(c.id)}
                          className={`flex items-center gap-3 rounded-lg border p-3 transition-all ${selectedColor === c.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"}`}>
                          <div className="flex gap-1.5">
                            <div className="h-6 w-6 rounded-full" style={{ background: c.primary }} />
                            <div className="h-6 w-6 rounded-full" style={{ background: c.accent }} />
                          </div>
                          <span className="text-sm font-medium">{c.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-border bg-card p-6 shadow-card animate-fade-in">
                    <div className="flex items-center gap-2 mb-4">
                      <Type className="h-5 w-5 text-accent" />
                      <h2 className="font-display text-lg font-semibold">Font</h2>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {fontOptions.map(f => (
                        <button key={f.id} onClick={() => setSelectedFont(f.id)}
                          className={`rounded-lg border p-3 text-left transition-all ${selectedFont === f.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"}`}>
                          <p className="text-lg font-semibold" style={{ fontFamily: f.family }}>{f.name}</p>
                          <p className="text-xs text-muted-foreground mt-0.5" style={{ fontFamily: f.family }}>The quick brown fox</p>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* Social Tab */}
              {activeTab === "social" && (
                <div className="rounded-xl border border-border bg-card p-6 shadow-card animate-fade-in">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-display text-lg font-semibold flex items-center gap-2"><Layers className="h-5 w-5 text-primary" /> Social Links</h2>
                    <button onClick={addSocialLink} className="inline-flex items-center gap-1.5 rounded-lg bg-secondary px-3 py-1.5 text-xs font-medium text-foreground hover:bg-secondary/80 transition-colors">
                      <Plus className="h-3 w-3" /> Add Link
                    </button>
                  </div>
                  <div className="space-y-3">
                    {socialLinks.map((link) => (
                      <div key={link.id} className="flex items-center gap-3">
                        <select value={link.platform} onChange={(e) => setSocialLinks(socialLinks.map(x => x.id === link.id ? { ...x, platform: e.target.value } : x))} className={inputClass + " max-w-[140px]"}>
                          <option value="">Platform</option>
                          <option value="GitHub">GitHub</option>
                          <option value="LinkedIn">LinkedIn</option>
                          <option value="Twitter">Twitter</option>
                          <option value="Dribbble">Dribbble</option>
                          <option value="Website">Website</option>
                        </select>
                        <input value={link.url} onChange={(e) => setSocialLinks(socialLinks.map(x => x.id === link.id ? { ...x, url: e.target.value } : x))} placeholder="URL" className={`flex-1 ${inputClass}`} />
                        <button onClick={() => removeSocialLink(link.id)} className="text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div>
              <div className="rounded-xl border border-border bg-card p-6 shadow-card sticky top-24">
                <div className="flex items-center gap-2 mb-4">
                  <Layout className="h-5 w-5 text-primary" />
                  <h2 className="font-display text-lg font-semibold">Quick Info</h2>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Template</span>
                    <span className="font-medium">{templates.find(t => t.id === selectedTemplate)?.name}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Color</span>
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full" style={{ background: currentColor.primary }} />
                      <span className="font-medium">{currentColor.name}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Font</span>
                    <span className="font-medium">{currentFont.name}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Theme</span>
                    <span className="font-medium">{isDarkPreview ? "Dark" : "Light"}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Projects</span>
                    <span className="font-medium">{projects.filter(p => p.name).length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Social Links</span>
                    <span className="font-medium">{socialLinks.filter(s => s.platform).length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Contact Form</span>
                    <span className={`font-medium ${showContactForm ? "text-primary" : "text-muted-foreground"}`}>{showContactForm ? "On" : "Off"}</span>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-border">
                  <button onClick={() => setIsPreview(true)} className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-primary/10 px-4 py-2.5 text-sm font-medium text-primary hover:bg-primary/20 transition-colors">
                    <Eye className="h-4 w-4" /> Preview Portfolio
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Portfolio;
