import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { FileText, Globe, Briefcase, MessageSquare, TrendingUp, CheckCircle, Clock, Star, Sparkles, ArrowRight, MapPin, Building2, Users, Eye, Zap, Target, Award, BookOpen } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";

const sampleJobs = [
  { id: "1", title: "Senior Frontend Developer", company: "TechNova Inc.", location: "San Francisco (Remote)", job_type: "Full-time", salary: "$140k–$180k", skills: ["React", "TypeScript", "Tailwind CSS"] },
  { id: "2", title: "Backend Engineer", company: "DataFlow Systems", location: "New York, NY", job_type: "Full-time", salary: "$130k–$165k", skills: ["Node.js", "PostgreSQL", "AWS"] },
  { id: "3", title: "UI/UX Design Intern", company: "CreativeHub", location: "Remote", job_type: "Internship", salary: "$25/hr", skills: ["Figma", "UI Design", "Prototyping"] },
  { id: "4", title: "Full Stack Developer", company: "StartupX", location: "Austin, TX (Hybrid)", job_type: "Full-time", salary: "$110k–$145k", skills: ["React", "Node.js", "Supabase"] },
  { id: "5", title: "Mobile Developer", company: "AppWorks", location: "London, UK (Remote)", job_type: "Full-time", salary: "£70k–£95k", skills: ["React Native", "TypeScript", "Firebase"] },
];

const careerTips = [
  { icon: Target, title: "Optimize Your LinkedIn", desc: "Profiles with professional photos get 14x more views." },
  { icon: BookOpen, title: "Learn a New Skill", desc: "TypeScript and AI/ML are the most in-demand skills in 2026." },
  { icon: Zap, title: "Tailor Your Resume", desc: "Customize your resume for each application to beat ATS filters." },
  { icon: Award, title: "Get Certified", desc: "AWS and Google Cloud certifications can boost salary by 20%." },
];

const Dashboard = () => {
  const { user, profile } = useAuth();
  const isRecruiter = profile?.role === 'recruiter';
  const [jobCount, setJobCount] = useState(0);
  const [postCount, setPostCount] = useState(0);

  useEffect(() => {
    const fetchCounts = async () => {
      const [jobsRes, postsRes] = await Promise.all([
        supabase.from('jobs').select('id', { count: 'exact', head: true }),
        user ? supabase.from('posts').select('id', { count: 'exact', head: true }).eq('user_id', user.id) : Promise.resolve({ count: 0 }),
      ]);
      setJobCount(jobsRes.count || 0);
      setPostCount(postsRes.count || 0);
    };
    fetchCounts();
  }, [user]);

  const quickActions = isRecruiter ? [
    { icon: Briefcase, label: "Post a Job", path: "/jobs", color: "gradient-primary" },
    { icon: MessageSquare, label: "AI Career Chat", path: "/chat", color: "gradient-accent" },
  ] : [
    { icon: FileText, label: "Build Resume", path: "/resume-builder", color: "gradient-primary" },
    { icon: Globe, label: "Generate Portfolio", path: "/portfolio", color: "gradient-accent" },
    { icon: Briefcase, label: "Find Jobs", path: "/jobs", color: "gradient-primary" },
    { icon: MessageSquare, label: "AI Career Chat", path: "/chat", color: "gradient-accent" },
  ];

  const stats = isRecruiter ? [
    { label: "Jobs Posted", value: jobCount.toString(), icon: Briefcase, change: "+2 this week" },
    { label: "Total Applicants", value: "—", icon: Users, change: "View in portal" },
    { label: "AI Chats", value: "∞", icon: MessageSquare, change: "Unlimited access" },
  ] : [
    { label: "Profile Strength", value: profile?.bio && profile?.skills?.length ? "Strong" : "Needs work", icon: TrendingUp, change: profile?.bio ? "Looking good!" : "Add bio & skills" },
    { label: "Jobs Available", value: (jobCount || sampleJobs.length).toString(), icon: Briefcase, change: "Browse now" },
    { label: "Your Posts", value: postCount.toString(), icon: Star, change: "Share updates" },
    { label: "AI Sessions", value: "∞", icon: Sparkles, change: "Unlimited access" },
  ];

  return (
    <div className="container py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold">Welcome back, {profile?.full_name?.split(' ')[0] || 'there'} 👋</h1>
        <p className="mt-1 text-muted-foreground">
          {isRecruiter ? "Manage your job postings and review applicants." : "Here's your career progress at a glance."}
        </p>
      </div>

      {/* Stats */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="rounded-xl border border-border bg-card p-5 shadow-card transition-all hover:border-primary/20">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-muted-foreground">{stat.label}</span>
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-4 w-4 text-primary" />
                </div>
              </div>
              <p className="font-display text-2xl font-bold">{stat.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{stat.change}</p>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="mb-4 font-display text-xl font-semibold">Quick Actions</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link key={action.label} to={action.path}
                className="group flex items-center gap-4 rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/30 hover:shadow-glow">
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${action.color}`}>
                  <Icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <span className="font-display font-semibold">{action.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Recommended Jobs */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-xl font-semibold">
              {isRecruiter ? "Recent Job Listings" : "Recommended Jobs"}
            </h2>
            <Link to="/jobs" className="inline-flex items-center gap-1 text-sm text-primary hover:underline">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="space-y-3">
            {sampleJobs.slice(0, 4).map((job) => (
              <Link key={job.id} to="/jobs"
                className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/30 hover:shadow-glow">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary font-display font-bold text-primary text-sm">
                  {job.company.split(' ').map(w => w[0]).join('').slice(0, 2)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display font-semibold text-sm">{job.title}</h3>
                      <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                        <Building2 className="h-3 w-3" /> {job.company}
                        <span className="text-border mx-1">•</span>
                        <MapPin className="h-3 w-3" /> {job.location}
                      </p>
                    </div>
                    <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      job.job_type === 'Internship' ? 'bg-accent/10 text-accent' : 'bg-primary/10 text-primary'
                    }`}>{job.job_type}</span>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">{job.salary}</span>
                    <span className="text-border">•</span>
                    <div className="flex gap-1.5">
                      {job.skills.slice(0, 3).map(s => (
                        <span key={s} className="rounded-full border border-primary/15 bg-primary/5 px-2 py-0.5 text-[10px] text-primary">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Profile Completion */}
          {!isRecruiter && (
            <div className="rounded-xl border border-border bg-card p-6 shadow-card">
              <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" /> Profile Completion
              </h3>
              {(() => {
                const items = [
                  { label: "Full name", done: !!profile?.full_name },
                  { label: "Headline", done: !!profile?.headline },
                  { label: "Bio", done: !!profile?.bio },
                  { label: "Skills", done: !!(profile?.skills && profile.skills.length > 0) },
                  { label: "Location", done: !!profile?.location },
                ];
                const completed = items.filter(i => i.done).length;
                const percent = Math.round((completed / items.length) * 100);
                return (
                  <>
                    <div className="mb-3 flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{completed}/{items.length} completed</span>
                      <span className="font-medium text-primary">{percent}%</span>
                    </div>
                    <div className="mb-4 h-2 rounded-full bg-secondary overflow-hidden">
                      <div className="h-full rounded-full gradient-primary transition-all" style={{ width: `${percent}%` }} />
                    </div>
                    <div className="space-y-2">
                      {items.map(item => (
                        <div key={item.label} className="flex items-center gap-2 text-sm">
                          <CheckCircle className={`h-4 w-4 ${item.done ? 'text-primary' : 'text-muted-foreground/30'}`} />
                          <span className={item.done ? 'text-foreground' : 'text-muted-foreground'}>{item.label}</span>
                        </div>
                      ))}
                    </div>
                    {percent < 100 && (
                      <Link to="/profile" className="mt-4 block text-center gradient-primary rounded-lg py-2 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90">
                        Complete Profile
                      </Link>
                    )}
                  </>
                );
              })()}
            </div>
          )}

          {/* Career Tips */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-card">
            <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-accent" /> Career Tips
            </h3>
            <div className="space-y-4">
              {careerTips.map((tip) => {
                const Icon = tip.icon;
                return (
                  <div key={tip.title} className="flex gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                      <Icon className="h-4 w-4 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{tip.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{tip.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Activity */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-card">
            <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
              <Clock className="h-5 w-5 text-muted-foreground" /> Recent Activity
            </h3>
            <div className="space-y-3">
              {[
                { text: "Account created", time: "Just now", icon: CheckCircle },
                { text: "Profile setup started", time: "Just now", icon: Eye },
                { text: "Explore the dashboard", time: "Now", icon: Star },
              ].map((activity, i) => {
                const Icon = activity.icon;
                return (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <Icon className="h-4 w-4 text-primary shrink-0" />
                    <span className="flex-1 text-muted-foreground">{activity.text}</span>
                    <span className="text-xs text-muted-foreground/60">{activity.time}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
