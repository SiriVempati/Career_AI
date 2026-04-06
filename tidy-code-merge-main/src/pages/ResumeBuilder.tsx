import { useState } from "react";
import { FileText, Sparkles, Plus, Trash2, Download, TrendingUp, GraduationCap, Award, FolderOpen, Languages, Wrench, Linkedin, Github, Phone, MapPin, Globe, Eye, Code, Palette, ExternalLink, Sun, Moon, Layout, Layers, Briefcase, Mail, Twitter, Image, Type, PaintBucket } from "lucide-react";
import { downloadPDF } from "@/lib/pdf";

// ── Resume Types ──
interface BulletPoint { id: string; text: string; }
interface Experience { id: string; title: string; company: string; duration: string; location: string; bullets: BulletPoint[]; }
interface Education { id: string; degree: string; school: string; year: string; gpa: string; }
interface Certification { id: string; name: string; issuer: string; date: string; }
interface ResumeProject { id: string; name: string; tech: string; description: string; }
interface Language { id: string; name: string; level: string; }

// ── Portfolio Types ──
interface PortfolioProject { id: string; name: string; description: string; tags: string; link: string; }
interface SocialLink { id: string; platform: string; url: string; }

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

const ResumeBuilder = () => {
  // ── Top-level mode: "resume" or "portfolio" ──
  const [mode, setMode] = useState<"resume" | "portfolio">("resume");

  // ══════════ RESUME STATE ══════════
  const [name, setName] = useState("John Doe");
  const [title, setTitle] = useState("Software Engineer");
  const [email, setEmail] = useState("john@example.com");
  const [phone, setPhone] = useState("+1 (555) 123-4567");
  const [location, setLocation] = useState("San Francisco, CA");
  const [linkedin, setLinkedin] = useState("linkedin.com/in/johndoe");
  const [github, setGithub] = useState("github.com/johndoe");
  const [website, setWebsite] = useState("johndoe.dev");
  const [summary, setSummary] = useState("Passionate software engineer with 3+ years of experience building scalable web applications.");
  const [skills, setSkills] = useState("React, TypeScript, Node.js, Python, PostgreSQL, AWS, Docker, Git, GraphQL, REST APIs");
  const [atsScore] = useState(85);

  const [experiences, setExperiences] = useState<Experience[]>([
    { id: "1", title: "Frontend Developer", company: "TechCorp Inc.", duration: "2023 - Present", location: "San Francisco, CA",
      bullets: [
        { id: "b1", text: "Developed and maintained 15+ React components, improving code reusability by 40%" },
        { id: "b2", text: "Optimized page load performance by 60% through lazy loading and code splitting" },
      ],
    },
  ]);

  const [education, setEducation] = useState<Education[]>([
    { id: "1", degree: "B.S. Computer Science", school: "Stanford University", year: "2019 - 2023", gpa: "3.8" },
  ]);

  const [certifications, setCertifications] = useState<Certification[]>([
    { id: "1", name: "AWS Solutions Architect", issuer: "Amazon Web Services", date: "2024" },
  ]);

  const [resumeProjects, setResumeProjects] = useState<ResumeProject[]>([
    { id: "1", name: "E-commerce Platform", tech: "React, Node.js, Stripe", description: "Full-stack marketplace with payment integration serving 1000+ users" },
  ]);

  const [languages, setLanguages] = useState<Language[]>([
    { id: "1", name: "English", level: "Native" },
    { id: "2", name: "Spanish", level: "Intermediate" },
  ]);

  const [activeSection, setActiveSection] = useState("basic");

  const addExperience = () => setExperiences([...experiences, { id: Date.now().toString(), title: "", company: "", duration: "", location: "", bullets: [] }]);
  const addBullet = (expId: string) => setExperiences(experiences.map(exp => exp.id === expId ? { ...exp, bullets: [...exp.bullets, { id: Date.now().toString(), text: "" }] } : exp));
  const removeExperience = (expId: string) => setExperiences(experiences.filter(exp => exp.id !== expId));
  const addEducation = () => setEducation([...education, { id: Date.now().toString(), degree: "", school: "", year: "", gpa: "" }]);
  const removeEducation = (id: string) => setEducation(education.filter(e => e.id !== id));
  const addCertification = () => setCertifications([...certifications, { id: Date.now().toString(), name: "", issuer: "", date: "" }]);
  const removeCertification = (id: string) => setCertifications(certifications.filter(c => c.id !== id));
  const addResumeProject = () => setResumeProjects([...resumeProjects, { id: Date.now().toString(), name: "", tech: "", description: "" }]);
  const removeResumeProject = (id: string) => setResumeProjects(resumeProjects.filter(p => p.id !== id));
  const addLanguage = () => setLanguages([...languages, { id: Date.now().toString(), name: "", level: "" }]);
  const removeLanguage = (id: string) => setLanguages(languages.filter(l => l.id !== id));

  const scoreColor = atsScore >= 80 ? "text-primary" : atsScore >= 60 ? "text-accent" : "text-destructive";
  const inputClass = "w-full rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary";

  const resumeSections = [
    { id: "basic", label: "Basic Info", icon: FileText },
    { id: "summary", label: "Summary", icon: Sparkles },
    { id: "experience", label: "Experience", icon: FolderOpen },
    { id: "education", label: "Education", icon: GraduationCap },
    { id: "skills", label: "Skills", icon: Wrench },
    { id: "projects", label: "Projects", icon: FolderOpen },
    { id: "certifications", label: "Certifications", icon: Award },
    { id: "languages", label: "Languages", icon: Languages },
  ];

  const handleDownloadResume = async () => {
    await downloadPDF("resume-print", `${name.replace(/\s+/g, "_")}_Resume`);
  };

  // ══════════ PORTFOLIO STATE ══════════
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

  const [portfolioProjects, setPortfolioProjects] = useState<PortfolioProject[]>([
    { id: "1", name: "E-commerce Platform", description: "A full-stack marketplace with payment integration, real-time inventory, and admin dashboard.", tags: "React, Node.js, Stripe", link: "https://example.com" },
    { id: "2", name: "Task Manager App", description: "Collaborative project management tool with drag-and-drop boards and real-time sync.", tags: "React, Firebase, Tailwind", link: "https://example.com" },
    { id: "3", name: "AI Chat Interface", description: "Conversational AI assistant with natural language processing and context awareness.", tags: "Python, OpenAI, React", link: "https://example.com" },
  ]);

  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([
    { id: "1", platform: "GitHub", url: "https://github.com/johndoe" },
    { id: "2", platform: "LinkedIn", url: "https://linkedin.com/in/johndoe" },
    { id: "3", platform: "Twitter", url: "https://twitter.com/johndoe" },
  ]);

  const [portfolioSkills] = useState(["React", "TypeScript", "Node.js", "Python", "PostgreSQL", "AWS", "Docker", "GraphQL", "Figma", "Git"]);

  const addPortfolioProject = () => setPortfolioProjects([...portfolioProjects, { id: Date.now().toString(), name: "", description: "", tags: "", link: "" }]);
  const removePortfolioProject = (id: string) => setPortfolioProjects(portfolioProjects.filter(p => p.id !== id));
  const addSocialLink = () => setSocialLinks([...socialLinks, { id: Date.now().toString(), platform: "", url: "" }]);
  const removeSocialLink = (id: string) => setSocialLinks(socialLinks.filter(s => s.id !== id));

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

  const portfolioTabs = [
    { id: "content", label: "Content", icon: Type },
    { id: "projects", label: "Projects", icon: Briefcase },
    { id: "design", label: "Design", icon: PaintBucket },
    { id: "social", label: "Social & Links", icon: Layers },
  ];

  // ══════════ RENDER ══════════
  return (
    <div className="container py-8">
      {/* Hidden print-ready resume */}
      <div id="resume-print" style={{ display: "none", position: "absolute", left: "-9999px", top: 0, width: "794px" }}>
        <div style={{ fontFamily: "Georgia, serif", color: "#111", background: "#fff", padding: "40px 48px", lineHeight: 1.5, fontSize: "12px" }}>
          <div style={{ textAlign: "center", marginBottom: "16px", borderBottom: "2px solid #333", paddingBottom: "12px" }}>
            <h1 style={{ fontSize: "24px", fontWeight: 700, margin: 0, letterSpacing: "1px" }}>{name}</h1>
            <p style={{ fontSize: "14px", color: "#555", margin: "4px 0" }}>{title}</p>
            <p style={{ fontSize: "11px", color: "#666", margin: "4px 0" }}>{[phone, email, location].filter(Boolean).join(" • ")}</p>
            <p style={{ fontSize: "11px", color: "#666", margin: "2px 0" }}>{[linkedin, github, website].filter(Boolean).join(" • ")}</p>
          </div>
          {summary && (
            <div style={{ marginBottom: "14px" }}>
              <h2 style={{ fontSize: "13px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: "1px solid #ccc", paddingBottom: "4px", marginBottom: "6px" }}>Professional Summary</h2>
              <p style={{ margin: 0, color: "#333" }}>{summary}</p>
            </div>
          )}
          {experiences.length > 0 && experiences.some(e => e.title) && (
            <div style={{ marginBottom: "14px" }}>
              <h2 style={{ fontSize: "13px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: "1px solid #ccc", paddingBottom: "4px", marginBottom: "6px" }}>Experience</h2>
              {experiences.filter(e => e.title).map(exp => (
                <div key={exp.id} style={{ marginBottom: "10px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                    <strong style={{ fontSize: "13px" }}>{exp.title}</strong>
                    <span style={{ fontSize: "11px", color: "#666" }}>{exp.duration}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                    <em style={{ color: "#555" }}>{exp.company}</em>
                    <span style={{ fontSize: "11px", color: "#666" }}>{exp.location}</span>
                  </div>
                  {exp.bullets.length > 0 && (
                    <ul style={{ margin: "4px 0 0 16px", paddingLeft: "4px" }}>
                      {exp.bullets.filter(b => b.text).map(b => (
                        <li key={b.id} style={{ marginBottom: "2px" }}>{b.text}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          )}
          {education.length > 0 && education.some(e => e.degree) && (
            <div style={{ marginBottom: "14px" }}>
              <h2 style={{ fontSize: "13px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: "1px solid #ccc", paddingBottom: "4px", marginBottom: "6px" }}>Education</h2>
              {education.filter(e => e.degree).map(edu => (
                <div key={edu.id} style={{ marginBottom: "6px", display: "flex", justifyContent: "space-between" }}>
                  <div>
                    <strong>{edu.degree}</strong>
                    <span style={{ color: "#555" }}> — {edu.school}</span>
                    {edu.gpa && <span style={{ color: "#666" }}> | GPA: {edu.gpa}</span>}
                  </div>
                  <span style={{ fontSize: "11px", color: "#666" }}>{edu.year}</span>
                </div>
              ))}
            </div>
          )}
          {skills && (
            <div style={{ marginBottom: "14px" }}>
              <h2 style={{ fontSize: "13px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: "1px solid #ccc", paddingBottom: "4px", marginBottom: "6px" }}>Skills</h2>
              <p style={{ margin: 0, color: "#333" }}>{skills}</p>
            </div>
          )}
          {resumeProjects.length > 0 && resumeProjects.some(p => p.name) && (
            <div style={{ marginBottom: "14px" }}>
              <h2 style={{ fontSize: "13px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: "1px solid #ccc", paddingBottom: "4px", marginBottom: "6px" }}>Projects</h2>
              {resumeProjects.filter(p => p.name).map(proj => (
                <div key={proj.id} style={{ marginBottom: "6px" }}>
                  <strong>{proj.name}</strong>
                  {proj.tech && <span style={{ color: "#666" }}> | {proj.tech}</span>}
                  {proj.description && <p style={{ margin: "2px 0 0", color: "#444" }}>{proj.description}</p>}
                </div>
              ))}
            </div>
          )}
          {certifications.length > 0 && certifications.some(c => c.name) && (
            <div style={{ marginBottom: "14px" }}>
              <h2 style={{ fontSize: "13px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: "1px solid #ccc", paddingBottom: "4px", marginBottom: "6px" }}>Certifications</h2>
              {certifications.filter(c => c.name).map(cert => (
                <div key={cert.id} style={{ marginBottom: "4px", display: "flex", justifyContent: "space-between" }}>
                  <span><strong>{cert.name}</strong> — {cert.issuer}</span>
                  <span style={{ fontSize: "11px", color: "#666" }}>{cert.date}</span>
                </div>
              ))}
            </div>
          )}
          {languages.length > 0 && languages.some(l => l.name) && (
            <div>
              <h2 style={{ fontSize: "13px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1.5px", borderBottom: "1px solid #ccc", paddingBottom: "4px", marginBottom: "6px" }}>Languages</h2>
              <p style={{ margin: 0, color: "#333" }}>{languages.filter(l => l.name).map(l => `${l.name}${l.level ? ` (${l.level})` : ""}`).join(" • ")}</p>
            </div>
          )}
        </div>
      </div>

      {/* ══ Page Header ══ */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold flex items-center gap-3">
            <FileText className="h-8 w-8 text-primary" /> Resume & Portfolio Builder
          </h1>
          <p className="mt-1 text-muted-foreground">Create your professional resume or portfolio website.</p>
        </div>
        <div className="flex gap-3">
          {mode === "resume" ? (
            <>
              <button className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-4 py-2 text-sm font-medium transition-colors hover:bg-secondary/80">
                <Sparkles className="h-4 w-4 text-primary" /> AI Auto-Fill
              </button>
              <button onClick={handleDownloadResume} className="gradient-primary inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90">
                <Download className="h-4 w-4" /> Export PDF
              </button>
            </>
          ) : (
            <>
              <button onClick={() => setIsDarkPreview(!isDarkPreview)} className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-3 py-2 text-sm font-medium transition-colors hover:bg-secondary/80">
                {isDarkPreview ? <Sun className="h-4 w-4 text-accent" /> : <Moon className="h-4 w-4 text-primary" />}
                {isDarkPreview ? "Light" : "Dark"}
              </button>
              <button onClick={() => setIsPreview(!isPreview)} className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-4 py-2 text-sm font-medium transition-colors hover:bg-secondary/80">
                {isPreview ? <Code className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                {isPreview ? "Edit" : "Preview"}
              </button>
              <button onClick={async () => {
                if (!isPreview) setIsPreview(true);
                await new Promise(r => setTimeout(r, 500));
                await downloadPDF("portfolio-preview", "My_Portfolio");
              }} className="gradient-primary inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90">
                <Download className="h-4 w-4" /> Download
              </button>
            </>
          )}
        </div>
      </div>

      {/* ══ Mode Toggle ══ */}
      <div className="mb-6 flex rounded-xl border border-border bg-secondary p-1 w-fit">
        <button onClick={() => { setMode("resume"); setIsPreview(false); }}
          className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-all ${mode === "resume" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
          <FileText className="h-4 w-4" /> Resume
        </button>
        <button onClick={() => { setMode("portfolio"); }}
          className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-all ${mode === "portfolio" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
          <Globe className="h-4 w-4" /> Portfolio
        </button>
      </div>

      {/* ══════════ RESUME MODE ══════════ */}
      {mode === "resume" && (
        <>
          <div className="mb-6 flex flex-wrap gap-2">
            {resumeSections.map(s => (
              <button key={s.id} onClick={() => setActiveSection(s.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-all ${activeSection === s.id ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"}`}>
                <s.icon className="h-3.5 w-3.5" /> {s.label}
              </button>
            ))}
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              {activeSection === "basic" && (
                <div className="rounded-xl border border-border bg-card p-6 shadow-card animate-fade-in">
                  <h2 className="mb-4 font-display text-lg font-semibold">Basic Information</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div><label className="mb-1 block text-sm text-muted-foreground">Full Name</label><input value={name} onChange={(e) => setName(e.target.value)} className={inputClass} /></div>
                    <div><label className="mb-1 block text-sm text-muted-foreground">Job Title</label><input value={title} onChange={(e) => setTitle(e.target.value)} className={inputClass} /></div>
                    <div><label className="mb-1 block text-sm text-muted-foreground flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" /> Phone</label><input value={phone} onChange={(e) => setPhone(e.target.value)} className={inputClass} /></div>
                    <div><label className="mb-1 block text-sm text-muted-foreground">Email</label><input value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} /></div>
                    <div><label className="mb-1 block text-sm text-muted-foreground flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> Location</label><input value={location} onChange={(e) => setLocation(e.target.value)} className={inputClass} /></div>
                    <div><label className="mb-1 block text-sm text-muted-foreground flex items-center gap-1.5"><Linkedin className="h-3.5 w-3.5" /> LinkedIn</label><input value={linkedin} onChange={(e) => setLinkedin(e.target.value)} className={inputClass} /></div>
                    <div><label className="mb-1 block text-sm text-muted-foreground flex items-center gap-1.5"><Github className="h-3.5 w-3.5" /> GitHub</label><input value={github} onChange={(e) => setGithub(e.target.value)} className={inputClass} /></div>
                    <div><label className="mb-1 block text-sm text-muted-foreground">Website / Portfolio</label><input value={website} onChange={(e) => setWebsite(e.target.value)} className={inputClass} /></div>
                  </div>
                </div>
              )}

              {activeSection === "summary" && (
                <div className="rounded-xl border border-border bg-card p-6 shadow-card animate-fade-in">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-display text-lg font-semibold">Professional Summary</h2>
                    <button className="inline-flex items-center gap-1.5 rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20 transition-colors"><Sparkles className="h-3 w-3" /> AI Generate</button>
                  </div>
                  <textarea value={summary} onChange={(e) => setSummary(e.target.value)} rows={4} className={`${inputClass} resize-none`} placeholder="Write a compelling summary of your career..." />
                  <p className="mt-2 text-xs text-muted-foreground">Tip: Keep it 2-4 sentences. Focus on your unique value proposition and key achievements.</p>
                </div>
              )}

              {activeSection === "experience" && (
                <div className="rounded-xl border border-border bg-card p-6 shadow-card animate-fade-in">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-display text-lg font-semibold">Work Experience</h2>
                    <button onClick={addExperience} className="inline-flex items-center gap-1.5 rounded-lg bg-secondary px-3 py-1.5 text-xs font-medium text-foreground hover:bg-secondary/80 transition-colors"><Plus className="h-3 w-3" /> Add</button>
                  </div>
                  <div className="space-y-6">
                    {experiences.map((exp) => (
                      <div key={exp.id} className="rounded-lg border border-border bg-background p-4">
                        <div className="mb-3 flex items-start justify-between">
                          <div className="grid flex-1 gap-3 sm:grid-cols-2">
                            <input value={exp.title} onChange={(e) => setExperiences(experiences.map(x => x.id === exp.id ? { ...x, title: e.target.value } : x))} placeholder="Job Title" className={inputClass} />
                            <input value={exp.company} onChange={(e) => setExperiences(experiences.map(x => x.id === exp.id ? { ...x, company: e.target.value } : x))} placeholder="Company" className={inputClass} />
                            <input value={exp.duration} onChange={(e) => setExperiences(experiences.map(x => x.id === exp.id ? { ...x, duration: e.target.value } : x))} placeholder="Duration (e.g. Jan 2023 - Present)" className={inputClass} />
                            <input value={exp.location} onChange={(e) => setExperiences(experiences.map(x => x.id === exp.id ? { ...x, location: e.target.value } : x))} placeholder="Location" className={inputClass} />
                          </div>
                          <button onClick={() => removeExperience(exp.id)} className="ml-2 text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                        </div>
                        <div className="space-y-2">
                          {exp.bullets.map((bullet) => (
                            <div key={bullet.id} className="flex items-start gap-2">
                              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                              <input value={bullet.text} onChange={(e) => setExperiences(experiences.map(x => x.id === exp.id ? { ...x, bullets: x.bullets.map(b => b.id === bullet.id ? { ...b, text: e.target.value } : b) } : x))}
                                className={`flex-1 ${inputClass}`} placeholder="Describe your achievement using action verbs and metrics..." />
                            </div>
                          ))}
                          <div className="flex gap-2">
                            <button onClick={() => addBullet(exp.id)} className="text-xs text-muted-foreground hover:text-foreground transition-colors">+ Add bullet point</button>
                            <button className="inline-flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-colors"><Sparkles className="h-3 w-3" /> AI Generate</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSection === "education" && (
                <div className="rounded-xl border border-border bg-card p-6 shadow-card animate-fade-in">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-display text-lg font-semibold flex items-center gap-2"><GraduationCap className="h-5 w-5 text-accent" /> Education</h2>
                    <button onClick={addEducation} className="inline-flex items-center gap-1.5 rounded-lg bg-secondary px-3 py-1.5 text-xs font-medium text-foreground hover:bg-secondary/80 transition-colors"><Plus className="h-3 w-3" /> Add</button>
                  </div>
                  <div className="space-y-4">
                    {education.map((edu) => (
                      <div key={edu.id} className="rounded-lg border border-border bg-background p-4">
                        <div className="flex items-start justify-between">
                          <div className="grid flex-1 gap-3 sm:grid-cols-2">
                            <input value={edu.degree} onChange={(e) => setEducation(education.map(x => x.id === edu.id ? { ...x, degree: e.target.value } : x))} placeholder="Degree" className={inputClass} />
                            <input value={edu.school} onChange={(e) => setEducation(education.map(x => x.id === edu.id ? { ...x, school: e.target.value } : x))} placeholder="University / School" className={inputClass} />
                            <input value={edu.year} onChange={(e) => setEducation(education.map(x => x.id === edu.id ? { ...x, year: e.target.value } : x))} placeholder="Year" className={inputClass} />
                            <input value={edu.gpa} onChange={(e) => setEducation(education.map(x => x.id === edu.id ? { ...x, gpa: e.target.value } : x))} placeholder="GPA (optional)" className={inputClass} />
                          </div>
                          <button onClick={() => removeEducation(edu.id)} className="ml-2 text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSection === "skills" && (
                <div className="rounded-xl border border-border bg-card p-6 shadow-card animate-fade-in">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-display text-lg font-semibold flex items-center gap-2"><Wrench className="h-5 w-5 text-primary" /> Skills</h2>
                    <button className="inline-flex items-center gap-1.5 rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20 transition-colors"><Sparkles className="h-3 w-3" /> AI Suggest Skills</button>
                  </div>
                  <textarea value={skills} onChange={(e) => setSkills(e.target.value)} rows={3} className={`${inputClass} resize-none`} placeholder="Enter skills separated by commas..." />
                  <div className="mt-4">
                    <p className="text-xs text-muted-foreground mb-2">Preview:</p>
                    <div className="flex flex-wrap gap-2">
                      {skills.split(",").map((skill, i) => skill.trim() && (
                        <span key={i} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">{skill.trim()}</span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeSection === "projects" && (
                <div className="rounded-xl border border-border bg-card p-6 shadow-card animate-fade-in">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-display text-lg font-semibold flex items-center gap-2"><FolderOpen className="h-5 w-5 text-accent" /> Projects</h2>
                    <button onClick={addResumeProject} className="inline-flex items-center gap-1.5 rounded-lg bg-secondary px-3 py-1.5 text-xs font-medium text-foreground hover:bg-secondary/80 transition-colors"><Plus className="h-3 w-3" /> Add</button>
                  </div>
                  <div className="space-y-4">
                    {resumeProjects.map((proj) => (
                      <div key={proj.id} className="rounded-lg border border-border bg-background p-4">
                        <div className="flex items-start justify-between">
                          <div className="grid flex-1 gap-3 sm:grid-cols-2">
                            <input value={proj.name} onChange={(e) => setResumeProjects(resumeProjects.map(x => x.id === proj.id ? { ...x, name: e.target.value } : x))} placeholder="Project Name" className={inputClass} />
                            <input value={proj.tech} onChange={(e) => setResumeProjects(resumeProjects.map(x => x.id === proj.id ? { ...x, tech: e.target.value } : x))} placeholder="Technologies Used" className={inputClass} />
                          </div>
                          <button onClick={() => removeResumeProject(proj.id)} className="ml-2 text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                        </div>
                        <textarea value={proj.description} onChange={(e) => setResumeProjects(resumeProjects.map(x => x.id === proj.id ? { ...x, description: e.target.value } : x))}
                          placeholder="Brief description..." rows={2} className={`mt-3 ${inputClass} resize-none`} />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSection === "certifications" && (
                <div className="rounded-xl border border-border bg-card p-6 shadow-card animate-fade-in">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-display text-lg font-semibold flex items-center gap-2"><Award className="h-5 w-5 text-accent" /> Certifications</h2>
                    <button onClick={addCertification} className="inline-flex items-center gap-1.5 rounded-lg bg-secondary px-3 py-1.5 text-xs font-medium text-foreground hover:bg-secondary/80 transition-colors"><Plus className="h-3 w-3" /> Add</button>
                  </div>
                  <div className="space-y-4">
                    {certifications.map((cert) => (
                      <div key={cert.id} className="rounded-lg border border-border bg-background p-4">
                        <div className="flex items-start justify-between">
                          <div className="grid flex-1 gap-3 sm:grid-cols-3">
                            <input value={cert.name} onChange={(e) => setCertifications(certifications.map(x => x.id === cert.id ? { ...x, name: e.target.value } : x))} placeholder="Certification Name" className={inputClass} />
                            <input value={cert.issuer} onChange={(e) => setCertifications(certifications.map(x => x.id === cert.id ? { ...x, issuer: e.target.value } : x))} placeholder="Issuing Organization" className={inputClass} />
                            <input value={cert.date} onChange={(e) => setCertifications(certifications.map(x => x.id === cert.id ? { ...x, date: e.target.value } : x))} placeholder="Date" className={inputClass} />
                          </div>
                          <button onClick={() => removeCertification(cert.id)} className="ml-2 text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSection === "languages" && (
                <div className="rounded-xl border border-border bg-card p-6 shadow-card animate-fade-in">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-display text-lg font-semibold flex items-center gap-2"><Languages className="h-5 w-5 text-primary" /> Languages</h2>
                    <button onClick={addLanguage} className="inline-flex items-center gap-1.5 rounded-lg bg-secondary px-3 py-1.5 text-xs font-medium text-foreground hover:bg-secondary/80 transition-colors"><Plus className="h-3 w-3" /> Add</button>
                  </div>
                  <div className="space-y-4">
                    {languages.map((lang) => (
                      <div key={lang.id} className="rounded-lg border border-border bg-background p-4">
                        <div className="flex items-start justify-between">
                          <div className="grid flex-1 gap-3 sm:grid-cols-2">
                            <input value={lang.name} onChange={(e) => setLanguages(languages.map(x => x.id === lang.id ? { ...x, name: e.target.value } : x))} placeholder="Language" className={inputClass} />
                            <select value={lang.level} onChange={(e) => setLanguages(languages.map(x => x.id === lang.id ? { ...x, level: e.target.value } : x))} className={inputClass}>
                              <option value="">Select proficiency</option>
                              <option value="Native">Native</option>
                              <option value="Fluent">Fluent</option>
                              <option value="Advanced">Advanced</option>
                              <option value="Intermediate">Intermediate</option>
                              <option value="Basic">Basic</option>
                            </select>
                          </div>
                          <button onClick={() => removeLanguage(lang.id)} className="ml-2 text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Resume Sidebar */}
            <div className="space-y-6">
              <div className="rounded-xl border border-border bg-card p-6 shadow-card sticky top-24">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <h2 className="font-display text-lg font-semibold">ATS Score</h2>
                </div>
                <div className="flex items-center justify-center mb-4">
                  <div className="relative flex h-32 w-32 items-center justify-center">
                    <svg className="h-32 w-32 -rotate-90" viewBox="0 0 120 120">
                      <circle cx="60" cy="60" r="50" fill="none" stroke="hsl(var(--border))" strokeWidth="8" />
                      <circle cx="60" cy="60" r="50" fill="none" stroke="hsl(var(--primary))" strokeWidth="8"
                        strokeDasharray={`${atsScore * 3.14} ${314 - atsScore * 3.14}`} strokeLinecap="round" />
                    </svg>
                    <span className={`absolute font-display text-3xl font-bold ${scoreColor}`}>{atsScore}</span>
                  </div>
                </div>
                <div className="space-y-3">
                  {[
                    { label: "Keywords Match", score: "92%" },
                    { label: "Formatting", score: "88%" },
                    { label: "Content Quality", score: "78%" },
                    { label: "Section Coverage", score: "90%" },
                    { label: "Action Verbs", score: "82%" },
                  ].map(item => (
                    <div key={item.label} className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{item.label}</span>
                      <span className="font-medium text-primary">{item.score}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-xs text-muted-foreground mb-2">Completion</p>
                  <div className="space-y-2">
                    {resumeSections.map(s => (
                      <div key={s.id} className="flex items-center gap-2 text-xs">
                        <div className={`h-2 w-2 rounded-full ${
                          s.id === "basic" ? "bg-primary" :
                          s.id === "summary" ? (summary ? "bg-primary" : "bg-muted-foreground/30") :
                          s.id === "experience" ? (experiences.length > 0 ? "bg-primary" : "bg-muted-foreground/30") :
                          s.id === "education" ? (education.length > 0 ? "bg-primary" : "bg-muted-foreground/30") :
                          s.id === "skills" ? (skills ? "bg-primary" : "bg-muted-foreground/30") :
                          s.id === "projects" ? (resumeProjects.length > 0 ? "bg-accent" : "bg-muted-foreground/30") :
                          s.id === "certifications" ? (certifications.length > 0 ? "bg-accent" : "bg-muted-foreground/30") :
                          languages.length > 0 ? "bg-accent" : "bg-muted-foreground/30"
                        }`} />
                        <span className="text-muted-foreground">{s.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* ══════════ PORTFOLIO MODE ══════════ */}
      {mode === "portfolio" && (
        <>
          {isPreview ? (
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
                  <p className="mt-4 max-w-md mx-auto text-muted-foreground">{bio}</p>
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
                  {portfolioSkills.map(skill => (
                    <span key={skill} className="rounded-full px-3 py-1 text-xs font-medium" style={{ background: `${currentColor.primary}15`, color: currentColor.primary }}>{skill}</span>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div className="p-12">
                <h3 className="text-2xl font-semibold mb-6 text-center" style={{ fontFamily: currentFont.family }}>Projects</h3>
                <div className="grid gap-6 md:grid-cols-3">
                  {portfolioProjects.filter(p => p.name).map(project => (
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
            <>
              <div className="mb-6 flex flex-wrap gap-2">
                {portfolioTabs.map(t => (
                  <button key={t.id} onClick={() => setActiveTab(t.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-all ${activeTab === t.id ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"}`}>
                    <t.icon className="h-3.5 w-3.5" /> {t.label}
                  </button>
                ))}
              </div>

              <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-6">
                  {activeTab === "content" && (
                    <>
                      <div className="rounded-xl border border-border bg-card p-6 shadow-card animate-fade-in">
                        <div className="flex items-center justify-between mb-4">
                          <h2 className="font-display text-lg font-semibold">Hero Content</h2>
                          <button className="inline-flex items-center gap-1.5 rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20 transition-colors"><Sparkles className="h-3 w-3" /> Auto-fill from Profile</button>
                        </div>
                        <div className="space-y-4">
                          <div><label className="mb-1 block text-sm text-muted-foreground">Headline</label><input value={headline} onChange={(e) => setHeadline(e.target.value)} className={inputClass} /></div>
                          <div><label className="mb-1 block text-sm text-muted-foreground">Bio</label><textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={2} className={`${inputClass} resize-none`} /></div>
                        </div>
                      </div>
                      <div className="rounded-xl border border-border bg-card p-6 shadow-card animate-fade-in">
                        <h2 className="font-display text-lg font-semibold mb-4">About Me</h2>
                        <textarea value={aboutMe} onChange={(e) => setAboutMe(e.target.value)} rows={4} className={`${inputClass} resize-none`} />
                      </div>
                      <div className="rounded-xl border border-border bg-card p-6 shadow-card animate-fade-in">
                        <h2 className="font-display text-lg font-semibold mb-4">Settings</h2>
                        <label className="flex items-center gap-3 cursor-pointer">
                          <div className={`relative h-6 w-11 rounded-full transition-colors ${showContactForm ? "bg-primary" : "bg-secondary"}`} onClick={() => setShowContactForm(!showContactForm)}>
                            <div className={`absolute top-0.5 h-5 w-5 rounded-full bg-foreground transition-transform ${showContactForm ? "translate-x-5" : "translate-x-0.5"}`} />
                          </div>
                          <span className="text-sm">Show Contact Form</span>
                        </label>
                      </div>
                    </>
                  )}

                  {activeTab === "projects" && (
                    <div className="rounded-xl border border-border bg-card p-6 shadow-card animate-fade-in">
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="font-display text-lg font-semibold flex items-center gap-2"><Briefcase className="h-5 w-5 text-accent" /> Projects</h2>
                        <button onClick={addPortfolioProject} className="inline-flex items-center gap-1.5 rounded-lg bg-secondary px-3 py-1.5 text-xs font-medium text-foreground hover:bg-secondary/80 transition-colors"><Plus className="h-3 w-3" /> Add Project</button>
                      </div>
                      <div className="space-y-4">
                        {portfolioProjects.map((proj) => (
                          <div key={proj.id} className="rounded-lg border border-border bg-background p-4">
                            <div className="flex items-start justify-between mb-3">
                              <div className="grid flex-1 gap-3 sm:grid-cols-2">
                                <input value={proj.name} onChange={(e) => setPortfolioProjects(portfolioProjects.map(x => x.id === proj.id ? { ...x, name: e.target.value } : x))} placeholder="Project Name" className={inputClass} />
                                <input value={proj.link} onChange={(e) => setPortfolioProjects(portfolioProjects.map(x => x.id === proj.id ? { ...x, link: e.target.value } : x))} placeholder="Live URL" className={inputClass} />
                              </div>
                              <button onClick={() => removePortfolioProject(proj.id)} className="ml-2 text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                            </div>
                            <textarea value={proj.description} onChange={(e) => setPortfolioProjects(portfolioProjects.map(x => x.id === proj.id ? { ...x, description: e.target.value } : x))}
                              placeholder="Project description..." rows={2} className={`${inputClass} resize-none mb-3`} />
                            <input value={proj.tags} onChange={(e) => setPortfolioProjects(portfolioProjects.map(x => x.id === proj.id ? { ...x, tags: e.target.value } : x))} placeholder="Tags (comma separated)" className={inputClass} />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === "design" && (
                    <>
                      <div className="rounded-xl border border-border bg-card p-6 shadow-card animate-fade-in">
                        <div className="flex items-center gap-2 mb-4"><Palette className="h-5 w-5 text-accent" /><h2 className="font-display text-lg font-semibold">Template</h2></div>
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
                        <div className="flex items-center gap-2 mb-4"><PaintBucket className="h-5 w-5 text-primary" /><h2 className="font-display text-lg font-semibold">Color Scheme</h2></div>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {colorSchemes.map(c => (
                            <button key={c.id} onClick={() => setSelectedColor(c.id)}
                              className={`flex items-center gap-3 rounded-lg border p-3 transition-all ${selectedColor === c.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"}`}>
                              <div className="flex gap-1.5"><div className="h-6 w-6 rounded-full" style={{ background: c.primary }} /><div className="h-6 w-6 rounded-full" style={{ background: c.accent }} /></div>
                              <span className="text-sm font-medium">{c.name}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="rounded-xl border border-border bg-card p-6 shadow-card animate-fade-in">
                        <div className="flex items-center gap-2 mb-4"><Type className="h-5 w-5 text-accent" /><h2 className="font-display text-lg font-semibold">Font</h2></div>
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

                  {activeTab === "social" && (
                    <div className="rounded-xl border border-border bg-card p-6 shadow-card animate-fade-in">
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="font-display text-lg font-semibold flex items-center gap-2"><Layers className="h-5 w-5 text-primary" /> Social Links</h2>
                        <button onClick={addSocialLink} className="inline-flex items-center gap-1.5 rounded-lg bg-secondary px-3 py-1.5 text-xs font-medium text-foreground hover:bg-secondary/80 transition-colors"><Plus className="h-3 w-3" /> Add Link</button>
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

                {/* Portfolio Sidebar */}
                <div>
                  <div className="rounded-xl border border-border bg-card p-6 shadow-card sticky top-24">
                    <div className="flex items-center gap-2 mb-4"><Layout className="h-5 w-5 text-primary" /><h2 className="font-display text-lg font-semibold">Quick Info</h2></div>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center justify-between"><span className="text-muted-foreground">Template</span><span className="font-medium">{templates.find(t => t.id === selectedTemplate)?.name}</span></div>
                      <div className="flex items-center justify-between"><span className="text-muted-foreground">Color</span><div className="flex items-center gap-2"><div className="h-3 w-3 rounded-full" style={{ background: currentColor.primary }} /><span className="font-medium">{currentColor.name}</span></div></div>
                      <div className="flex items-center justify-between"><span className="text-muted-foreground">Font</span><span className="font-medium">{currentFont.name}</span></div>
                      <div className="flex items-center justify-between"><span className="text-muted-foreground">Theme</span><span className="font-medium">{isDarkPreview ? "Dark" : "Light"}</span></div>
                      <div className="flex items-center justify-between"><span className="text-muted-foreground">Projects</span><span className="font-medium">{portfolioProjects.filter(p => p.name).length}</span></div>
                      <div className="flex items-center justify-between"><span className="text-muted-foreground">Social Links</span><span className="font-medium">{socialLinks.filter(s => s.platform).length}</span></div>
                      <div className="flex items-center justify-between"><span className="text-muted-foreground">Contact Form</span><span className={`font-medium ${showContactForm ? "text-primary" : "text-muted-foreground"}`}>{showContactForm ? "On" : "Off"}</span></div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-border">
                      <button onClick={() => setIsPreview(true)} className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-primary/10 px-4 py-2.5 text-sm font-medium text-primary hover:bg-primary/20 transition-colors"><Eye className="h-4 w-4" /> Preview Portfolio</button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
};

export default ResumeBuilder;
