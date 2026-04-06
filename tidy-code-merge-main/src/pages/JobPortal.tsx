import { useState, useEffect } from "react";
import { Search, MapPin, Building2, Clock, Briefcase, BookmarkPlus, Filter, Plus, X, Users, Send, CheckCircle, Eye } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Job {
  id: string;
  recruiter_id: string;
  title: string;
  company: string;
  location: string;
  job_type: string;
  salary: string | null;
  description: string;
  requirements: string | null;
  skills: string[];
  is_active: boolean;
  applicants_count: number;
  created_at: string;
}

interface Application {
  id: string;
  job_id: string;
  applicant_id: string;
  cover_letter: string | null;
  status: string;
  created_at: string;
  profiles?: { full_name: string | null; headline: string | null; role: string };
}

const jobTypes = ["All", "Full-time", "Part-time", "Internship", "Contract", "Remote"];

const sampleJobs: Job[] = [
  { id: "s1", recruiter_id: "", title: "Senior Frontend Developer", company: "TechNova Inc.", location: "San Francisco, CA (Remote)", job_type: "Full-time", salary: "$140k – $180k", description: "We are looking for a Senior Frontend Developer to join our growing team. You will work on building beautiful, performant user interfaces for our SaaS platform used by millions of users worldwide.\n\nKey responsibilities:\n• Lead frontend architecture decisions\n• Mentor junior developers\n• Collaborate with design and product teams\n• Implement responsive, accessible UI components", requirements: "Minimum 5 years of frontend development experience. Strong proficiency in React, TypeScript, and modern CSS.", skills: ["React", "TypeScript", "Tailwind CSS", "Next.js", "GraphQL"], is_active: true, applicants_count: 24, created_at: new Date(Date.now() - 2 * 86400000).toISOString() },
  { id: "s2", recruiter_id: "", title: "Backend Engineer", company: "DataFlow Systems", location: "New York, NY", job_type: "Full-time", salary: "$130k – $165k", description: "Join our backend team to build scalable APIs and data pipelines that power real-time analytics for Fortune 500 companies.\n\nYou will:\n• Design and implement RESTful and GraphQL APIs\n• Optimize database performance and queries\n• Build event-driven microservices", requirements: "Strong experience with Node.js or Python. Knowledge of PostgreSQL, Redis, and message queues.", skills: ["Node.js", "Python", "PostgreSQL", "AWS", "Docker"], is_active: true, applicants_count: 18, created_at: new Date(Date.now() - 3 * 86400000).toISOString() },
  { id: "s3", recruiter_id: "", title: "UI/UX Design Intern", company: "CreativeHub", location: "Remote", job_type: "Internship", salary: "$25/hr", description: "Exciting opportunity for aspiring designers! Work alongside our senior design team to create stunning interfaces for mobile and web applications.\n\nWhat you will learn:\n• User research and persona development\n• Wireframing and prototyping in Figma\n• Design system creation", requirements: "Currently pursuing a degree in Design, HCI, or related field. Familiarity with Figma or Sketch.", skills: ["Figma", "UI Design", "Prototyping", "User Research"], is_active: true, applicants_count: 42, created_at: new Date(Date.now() - 1 * 86400000).toISOString() },
  { id: "s4", recruiter_id: "", title: "Full Stack Developer", company: "StartupX", location: "Austin, TX (Hybrid)", job_type: "Full-time", salary: "$110k – $145k", description: "Be an early engineer at a fast-growing Y Combinator startup. Own features end-to-end, from database design to pixel-perfect UI.\n\nWhat we offer:\n• Equity package (0.5% - 1.0%)\n• Unlimited PTO\n• Annual learning budget of $3,000", requirements: "3+ years full-stack experience. Comfortable with both frontend and backend.", skills: ["React", "Node.js", "PostgreSQL", "TypeScript", "Supabase"], is_active: true, applicants_count: 31, created_at: new Date(Date.now() - 5 * 86400000).toISOString() },
  { id: "s5", recruiter_id: "", title: "DevOps Engineer", company: "CloudScale", location: "Seattle, WA (Remote)", job_type: "Contract", salary: "$90 – $120/hr", description: "Help us build and maintain our cloud infrastructure. Design CI/CD pipelines, manage Kubernetes clusters, and ensure our platform scales to handle millions of requests.", requirements: "Experience with Kubernetes, Terraform, and CI/CD tools. AWS or GCP certification preferred.", skills: ["Kubernetes", "Terraform", "AWS", "CI/CD", "Docker"], is_active: true, applicants_count: 12, created_at: new Date(Date.now() - 4 * 86400000).toISOString() },
  { id: "s6", recruiter_id: "", title: "Data Science Intern", company: "AI Labs", location: "Boston, MA", job_type: "Internship", salary: "$30/hr", description: "Work on real-world machine learning projects with our research team. Build predictive models, analyze large datasets, and present findings to stakeholders.", requirements: "Currently pursuing MS/PhD in CS, Statistics, or related field. Experience with Python, pandas, scikit-learn.", skills: ["Python", "Machine Learning", "TensorFlow", "SQL"], is_active: true, applicants_count: 56, created_at: new Date(Date.now() - 6 * 86400000).toISOString() },
  { id: "s7", recruiter_id: "", title: "Mobile Developer", company: "AppWorks", location: "London, UK (Remote)", job_type: "Full-time", salary: "£70k – £95k", description: "Build cross-platform mobile applications using React Native. Work on consumer-facing apps with millions of daily active users.", requirements: "3+ years mobile development experience. Proficiency in React Native and TypeScript.", skills: ["React Native", "TypeScript", "iOS", "Android", "Firebase"], is_active: true, applicants_count: 15, created_at: new Date(Date.now() - 7 * 86400000).toISOString() },
  { id: "s8", recruiter_id: "", title: "Product Manager", company: "InnovateCo", location: "Chicago, IL", job_type: "Full-time", salary: "$125k – $155k", description: "Drive product strategy for our B2B SaaS platform. Own the product roadmap, conduct user research, and work closely with engineering and design teams.", requirements: "4+ years product management experience. Strong analytical skills with A/B testing experience.", skills: ["Product Strategy", "Agile", "Data Analysis", "User Research"], is_active: true, applicants_count: 28, created_at: new Date(Date.now() - 8 * 86400000).toISOString() },
];

const JobPortal = () => {
  const { user, profile } = useAuth();
  const isRecruiter = profile?.role === 'recruiter';
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [jobs, setJobs] = useState<Job[]>([]);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showPostForm, setShowPostForm] = useState(false);
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [applications, setApplications] = useState<Application[]>([]);
  const [myApplications, setMyApplications] = useState<string[]>([]);
  const [viewApplicants, setViewApplicants] = useState(false);

  // Post job form
  const [jobForm, setJobForm] = useState({
    title: "", company: "", location: "", job_type: "Full-time",
    salary: "", description: "", requirements: "", skills: ""
  });

  // Apply form
  const [coverLetter, setCoverLetter] = useState("");

  useEffect(() => { fetchJobs(); }, []);

  useEffect(() => {
    if (user && !isRecruiter) fetchMyApplications();
  }, [user, isRecruiter]);

  const fetchJobs = async () => {
    const { data } = await supabase.from('jobs').select('*').eq('is_active', true).order('created_at', { ascending: false });
    if (data && data.length > 0) {
      setJobs(data as Job[]);
      if (!selectedJob) setSelectedJob(data[0] as Job);
    } else {
      setJobs(sampleJobs);
      setSelectedJob(sampleJobs[0]);
    }
  };

  const fetchMyApplications = async () => {
    if (!user) return;
    const { data } = await supabase.from('job_applications').select('job_id').eq('applicant_id', user.id);
    if (data) setMyApplications(data.map(a => a.job_id));
  };

  const fetchApplications = async (jobId: string) => {
    const { data: apps } = await supabase
      .from('job_applications')
      .select('*')
      .eq('job_id', jobId)
      .order('created_at', { ascending: false });
    if (!apps) return;
    const enriched = [];
    for (const app of apps) {
      const { data: prof } = await supabase
        .from('profiles')
        .select('full_name, headline, role')
        .eq('user_id', app.applicant_id)
        .single();
      enriched.push({ ...app, profiles: prof });
    }
    setApplications(enriched as unknown as Application[]);
  };

  const postJob = async () => {
    if (!user) return;
    const { error } = await supabase.from('jobs').insert({
      recruiter_id: user.id,
      title: jobForm.title,
      company: jobForm.company,
      location: jobForm.location,
      job_type: jobForm.job_type,
      salary: jobForm.salary || null,
      description: jobForm.description,
      requirements: jobForm.requirements || null,
      skills: jobForm.skills.split(",").map(s => s.trim()).filter(Boolean),
    });
    if (error) { toast.error("Failed to post job"); return; }
    toast.success("Job posted successfully!");
    setShowPostForm(false);
    setJobForm({ title: "", company: "", location: "", job_type: "Full-time", salary: "", description: "", requirements: "", skills: "" });
    fetchJobs();
  };

  const applyToJob = async () => {
    if (!user || !selectedJob) return;
    const { error } = await supabase.from('job_applications').insert({
      job_id: selectedJob.id,
      applicant_id: user.id,
      cover_letter: coverLetter || null,
    });
    if (error) {
      if (error.code === '23505') toast.error("You've already applied to this job");
      else toast.error("Failed to apply");
      return;
    }
    toast.success("Application submitted!");
    setShowApplyForm(false);
    setCoverLetter("");
    fetchMyApplications();
  };

  const updateApplicationStatus = async (appId: string, status: string) => {
    const { error } = await supabase.from('job_applications').update({ status }).eq('id', appId);
    if (error) { toast.error("Failed to update"); return; }
    toast.success(`Application ${status}`);
    if (selectedJob) fetchApplications(selectedJob.id);
  };

  const filtered = jobs.filter(
    (job) =>
      (typeFilter === "All" || job.job_type === typeFilter) &&
      (job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.company.toLowerCase().includes(search.toLowerCase()) ||
        job.skills.some((t) => t.toLowerCase().includes(search.toLowerCase())))
  );

  const timeSince = (date: string) => {
    const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  return (
    <div className="container py-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold flex items-center gap-3">
            <Briefcase className="h-8 w-8 text-primary" />
            {isRecruiter ? "Job Management" : "Job & Internship Portal"}
          </h1>
          <p className="mt-1 text-muted-foreground">
            {isRecruiter ? "Post jobs and manage applicants." : "Discover opportunities tailored to your skills."}
          </p>
        </div>
        {isRecruiter && (
          <button onClick={() => setShowPostForm(true)}
            className="gradient-primary inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90">
            <Plus className="h-4 w-4" /> Post New Job
          </button>
        )}
      </div>

      {/* Post Job Modal */}
      {showPostForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-2xl rounded-2xl border border-border bg-card p-8 shadow-card max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-xl font-bold">Post a New Job</h2>
              <button onClick={() => setShowPostForm(false)} className="text-muted-foreground hover:text-foreground"><X className="h-5 w-5" /></button>
            </div>
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm text-muted-foreground">Job Title *</label>
                  <input value={jobForm.title} onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
                    placeholder="e.g. Frontend Developer" className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                </div>
                <div>
                  <label className="mb-1 block text-sm text-muted-foreground">Company *</label>
                  <input value={jobForm.company} onChange={(e) => setJobForm({ ...jobForm, company: e.target.value })}
                    placeholder="e.g. TechCorp" className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                </div>
                <div>
                  <label className="mb-1 block text-sm text-muted-foreground">Location *</label>
                  <input value={jobForm.location} onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })}
                    placeholder="e.g. Remote, Mumbai" className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                </div>
                <div>
                  <label className="mb-1 block text-sm text-muted-foreground">Job Type *</label>
                  <select value={jobForm.job_type} onChange={(e) => setJobForm({ ...jobForm, job_type: e.target.value })}
                    className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary">
                    {["Full-time", "Part-time", "Internship", "Contract", "Remote"].map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-sm text-muted-foreground">Salary</label>
                  <input value={jobForm.salary} onChange={(e) => setJobForm({ ...jobForm, salary: e.target.value })}
                    placeholder="e.g. ₹5-8 LPA or $120k" className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                </div>
                <div>
                  <label className="mb-1 block text-sm text-muted-foreground">Skills (comma separated)</label>
                  <input value={jobForm.skills} onChange={(e) => setJobForm({ ...jobForm, skills: e.target.value })}
                    placeholder="React, TypeScript, Node.js" className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-sm text-muted-foreground">Description *</label>
                <textarea value={jobForm.description} onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })} rows={4}
                  placeholder="Describe the role, responsibilities, and what you're looking for..."
                  className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none" />
              </div>
              <div>
                <label className="mb-1 block text-sm text-muted-foreground">Requirements</label>
                <textarea value={jobForm.requirements} onChange={(e) => setJobForm({ ...jobForm, requirements: e.target.value })} rows={3}
                  placeholder="List the qualifications and experience needed..."
                  className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none" />
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={postJob} disabled={!jobForm.title || !jobForm.company || !jobForm.location || !jobForm.description}
                  className="gradient-primary flex-1 rounded-lg py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 disabled:opacity-50">
                  Post Job
                </button>
                <button onClick={() => setShowPostForm(false)}
                  className="rounded-lg border border-border bg-secondary px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary/80">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Apply Modal */}
      {showApplyForm && selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-8 shadow-card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-xl font-bold">Apply to {selectedJob.title}</h2>
              <button onClick={() => setShowApplyForm(false)} className="text-muted-foreground hover:text-foreground"><X className="h-5 w-5" /></button>
            </div>
            <p className="text-sm text-muted-foreground mb-4">at {selectedJob.company} • {selectedJob.location}</p>
            <div>
              <label className="mb-1 block text-sm text-muted-foreground">Cover Letter (optional)</label>
              <textarea value={coverLetter} onChange={(e) => setCoverLetter(e.target.value)} rows={5}
                placeholder="Tell the recruiter why you're a great fit..."
                className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none" />
            </div>
            <div className="flex gap-3 mt-4">
              <button onClick={applyToJob} className="gradient-primary flex-1 rounded-lg py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90">
                <Send className="h-4 w-4 inline mr-1.5" /> Submit Application
              </button>
              <button onClick={() => setShowApplyForm(false)}
                className="rounded-lg border border-border bg-secondary px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary/80">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Applicants Modal */}
      {viewApplicants && selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-2xl rounded-2xl border border-border bg-card p-8 shadow-card max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-xl font-bold">Applicants for {selectedJob.title}</h2>
              <button onClick={() => setViewApplicants(false)} className="text-muted-foreground hover:text-foreground"><X className="h-5 w-5" /></button>
            </div>
            {applications.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No applications yet.</p>
            ) : (
              <div className="space-y-4">
                {applications.map((app) => (
                  <div key={app.id} className="rounded-xl border border-border bg-background p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-medium text-sm">{(app as any).profiles?.full_name || "Anonymous"}</h3>
                        <p className="text-xs text-muted-foreground">{(app as any).profiles?.headline || "No headline"}</p>
                        <span className={`inline-block mt-1 rounded-full px-2 py-0.5 text-xs font-medium ${
                          (app as any).profiles?.role === 'student' ? 'bg-accent/10 text-accent' : 'bg-primary/10 text-primary'
                        }`}>
                          {((app as any).profiles?.role || 'job_seeker').replace('_', ' ')}
                        </span>
                      </div>
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        app.status === 'pending' ? 'bg-accent/10 text-accent' :
                        app.status === 'shortlisted' ? 'bg-primary/10 text-primary' :
                        app.status === 'accepted' ? 'bg-green-500/10 text-green-400' :
                        'bg-destructive/10 text-destructive'
                      }`}>{app.status}</span>
                    </div>
                    {app.cover_letter && <p className="text-sm text-muted-foreground mt-2 mb-3">{app.cover_letter}</p>}
                    <div className="flex gap-2">
                      <button onClick={() => updateApplicationStatus(app.id, 'shortlisted')}
                        className="rounded-lg bg-primary/10 px-3 py-1 text-xs font-medium text-primary hover:bg-primary/20 transition-colors">Shortlist</button>
                      <button onClick={() => updateApplicationStatus(app.id, 'accepted')}
                        className="rounded-lg bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400 hover:bg-green-500/20 transition-colors">Accept</button>
                      <button onClick={() => updateApplicationStatus(app.id, 'rejected')}
                        className="rounded-lg bg-destructive/10 px-3 py-1 text-xs font-medium text-destructive hover:bg-destructive/20 transition-colors">Reject</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Search & Filters */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search jobs, companies, or skills..."
            className="w-full rounded-lg border border-border bg-card py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Filter className="h-4 w-4 text-muted-foreground" />
          {jobTypes.map((t) => (
            <button key={t} onClick={() => setTypeFilter(t)}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                typeFilter === t ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}>{t}</button>
          ))}
        </div>
      </div>

      {/* Jobs Grid */}
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-2 space-y-3 max-h-[calc(100vh-16rem)] overflow-y-auto pr-2">
          {filtered.length === 0 && (
            <div className="rounded-xl border border-border bg-card p-8 text-center">
              <p className="text-muted-foreground">{isRecruiter ? "No jobs posted yet. Post your first job!" : "No jobs found. Try different filters."}</p>
            </div>
          )}
          {filtered.map((job) => (
            <button key={job.id} onClick={() => { setSelectedJob(job); setViewApplicants(false); }}
              className={`w-full rounded-xl border p-4 text-left transition-all ${
                selectedJob?.id === job.id ? "border-primary bg-primary/5 shadow-glow" : "border-border bg-card hover:border-primary/30"
              }`}>
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-display font-semibold text-sm">{job.title}</h3>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                    <Building2 className="h-3 w-3" /> {job.company}
                  </p>
                </div>
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                  job.job_type === 'Full-time' ? 'bg-primary/10 text-primary' :
                  job.job_type === 'Internship' ? 'bg-accent/10 text-accent' : 'bg-secondary text-muted-foreground'
                }`}>{job.job_type}</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {job.location}</span>
                <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {timeSince(job.created_at)}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Job Detail */}
        {selectedJob && (
          <div className="lg:col-span-3 rounded-xl border border-border bg-card p-8 shadow-card sticky top-24 h-fit">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="font-display text-2xl font-bold">{selectedJob.title}</h2>
                <p className="mt-1 text-muted-foreground flex items-center gap-2">
                  <Building2 className="h-4 w-4" /> {selectedJob.company}
                  <span className="text-border">•</span>
                  <MapPin className="h-4 w-4" /> {selectedJob.location}
                </p>
              </div>
            </div>

            <div className="mb-6 flex flex-wrap gap-4 text-sm">
              <span className="rounded-lg bg-secondary px-3 py-1.5 text-muted-foreground">{selectedJob.job_type}</span>
              {selectedJob.salary && <span className="rounded-lg bg-secondary px-3 py-1.5 text-muted-foreground">{selectedJob.salary}</span>}
              <span className="rounded-lg bg-secondary px-3 py-1.5 text-muted-foreground">{timeSince(selectedJob.created_at)}</span>
              <span className="rounded-lg bg-secondary px-3 py-1.5 text-muted-foreground flex items-center gap-1">
                <Users className="h-3.5 w-3.5" /> {selectedJob.applicants_count} applicants
              </span>
            </div>

            {selectedJob.skills.length > 0 && (
              <div className="mb-6">
                <h3 className="font-display font-semibold mb-3">Required Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedJob.skills.map((tag) => (
                    <span key={tag} className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm text-primary">{tag}</span>
                  ))}
                </div>
              </div>
            )}

            <div className="mb-6">
              <h3 className="font-display font-semibold mb-3">Job Description</h3>
              <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">{selectedJob.description}</p>
            </div>

            {selectedJob.requirements && (
              <div className="mb-8">
                <h3 className="font-display font-semibold mb-3">Requirements</h3>
                <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">{selectedJob.requirements}</p>
              </div>
            )}

            <div className="flex gap-3">
              {isRecruiter && selectedJob.recruiter_id === user?.id ? (
                <button onClick={() => { setViewApplicants(true); fetchApplications(selectedJob.id); }}
                  className="gradient-primary flex-1 rounded-lg py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 inline-flex items-center justify-center gap-2">
                  <Eye className="h-4 w-4" /> View Applicants
                </button>
              ) : !isRecruiter ? (
                myApplications.includes(selectedJob.id) ? (
                  <div className="flex-1 rounded-lg border border-primary/20 bg-primary/5 py-2.5 text-center text-sm font-medium text-primary inline-flex items-center justify-center gap-2">
                    <CheckCircle className="h-4 w-4" /> Applied
                  </div>
                ) : (
                  <button onClick={() => setShowApplyForm(true)}
                    className="gradient-primary flex-1 rounded-lg py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90">
                    Apply Now
                  </button>
                )
              ) : null}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobPortal;
