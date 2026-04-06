import { useState, useEffect } from "react";
import { Github, Linkedin, Globe, Mail, MapPin, Calendar, Edit3, ExternalLink, Building, Heart, MessageCircle, Image, Video, Trophy, Send, ThumbsUp, GraduationCap, Briefcase, Users, Eye, FileText, Clock, CheckCircle, XCircle } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Post {
  id: string;
  user_id: string;
  content: string;
  post_type: string;
  media_url: string | null;
  likes_count: number;
  created_at: string;
  profiles?: { full_name: string | null; headline: string | null; avatar_url: string | null; role: string };
  liked_by_me?: boolean;
}

interface JobWithApplications {
  id: string;
  title: string;
  company: string;
  location: string;
  job_type: string;
  applicants_count: number;
  created_at: string;
  is_active: boolean;
  applications: {
    id: string;
    status: string;
    cover_letter: string | null;
    created_at: string;
    applicant_profile?: { full_name: string | null; headline: string | null; role: string } | null;
  }[];
}

const roleConfig = {
  student: { icon: GraduationCap, label: "Student", color: "bg-accent/10 text-accent" },
  job_seeker: { icon: Briefcase, label: "Job Seeker", color: "bg-primary/10 text-primary" },
  recruiter: { icon: Users, label: "Recruiter", color: "bg-green-500/10 text-green-400" },
};

const Profile = () => {
  const { user, profile, refreshProfile } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPost, setNewPost] = useState("");
  const [postType, setPostType] = useState<string>("text");
  const [mediaUrl, setMediaUrl] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [recruiterJobs, setRecruiterJobs] = useState<JobWithApplications[]>([]);
  const [expandedJob, setExpandedJob] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({
    full_name: "", headline: "", bio: "", location: "", website: "", skills: ""
  });

  useEffect(() => {
    if (profile) {
      setEditForm({
        full_name: profile.full_name || "",
        headline: profile.headline || "",
        bio: profile.bio || "",
        location: profile.location || "",
        website: profile.website || "",
        skills: (profile.skills || []).join(", "),
      });
    }
    fetchPosts();
    if (profile?.role === 'recruiter') fetchRecruiterJobs();
  }, [profile]);

  const fetchRecruiterJobs = async () => {
    if (!user) return;
    const { data: jobs } = await supabase
      .from('jobs')
      .select('*')
      .eq('recruiter_id', user.id)
      .order('created_at', { ascending: false });

    if (!jobs) return;

    const jobsWithApps: JobWithApplications[] = [];
    for (const job of jobs) {
      const { data: apps } = await supabase
        .from('job_applications')
        .select('id, status, cover_letter, created_at, applicant_id')
        .eq('job_id', job.id)
        .order('created_at', { ascending: false });

      const applicationsWithProfiles = [];
      if (apps) {
        for (const app of apps) {
          const { data: prof } = await supabase
            .from('profiles')
            .select('full_name, headline, role')
            .eq('user_id', app.applicant_id)
            .single();
          applicationsWithProfiles.push({ ...app, applicant_profile: prof });
        }
      }
      jobsWithApps.push({ ...job, applications: applicationsWithProfiles });
    }
    setRecruiterJobs(jobsWithApps);
  };

  const updateApplicationStatus = async (applicationId: string, status: string) => {
    const { error } = await supabase
      .from('job_applications')
      .update({ status })
      .eq('id', applicationId);
    if (error) { toast.error("Failed to update status"); return; }
    toast.success(`Application ${status}!`);
    fetchRecruiterJobs();
  };

  const fetchPosts = async () => {
    if (!user) return;
    const { data } = await supabase
      .from('posts')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });
    if (data && data.length > 0) {
      setPosts(data as unknown as Post[]);
    } else {
      // Show sample posts to make the profile feel alive
      setPosts([
        {
          id: "sample-1",
          user_id: user.id,
          content: "🚀 Just completed my first full-stack project using React and Supabase! The learning curve was steep but totally worth it. Excited to share more about my journey into web development. #WebDev #React #Supabase",
          post_type: "text",
          media_url: null,
          likes_count: 12,
          created_at: new Date(Date.now() - 2 * 86400000).toISOString(),
        },
        {
          id: "sample-2",
          user_id: user.id,
          content: "📚 Great article on system design interviews! Key takeaways:\n\n• Always clarify requirements first\n• Start with high-level architecture\n• Think about scalability from day one\n• Don't forget about caching strategies\n\nWhat are your best tips for system design prep?",
          post_type: "text",
          media_url: null,
          likes_count: 8,
          created_at: new Date(Date.now() - 5 * 86400000).toISOString(),
        },
        {
          id: "sample-3",
          user_id: user.id,
          content: "🎉 Thrilled to announce that I've earned my AWS Solutions Architect certification! Months of hard work paid off. Cloud computing is the future and I'm ready for it! #AWS #CloudComputing #Certified",
          post_type: "achievement",
          media_url: null,
          likes_count: 24,
          created_at: new Date(Date.now() - 10 * 86400000).toISOString(),
        },
      ]);
    }
  };

  const createPost = async () => {
    if (!newPost.trim() || !user) return;
    const { error } = await supabase.from('posts').insert({
      user_id: user.id,
      content: newPost,
      post_type: postType,
      media_url: mediaUrl || null,
    });
    if (error) { toast.error("Failed to create post"); return; }
    toast.success("Post created!");
    setNewPost("");
    setMediaUrl("");
    setPostType("text");
    fetchPosts();
  };

  const saveProfile = async () => {
    if (!user) return;
    const { error } = await supabase.from('profiles').update({
      full_name: editForm.full_name,
      headline: editForm.headline,
      bio: editForm.bio,
      location: editForm.location,
      website: editForm.website,
      skills: editForm.skills.split(",").map(s => s.trim()).filter(Boolean),
    }).eq('user_id', user.id);
    if (error) { toast.error("Failed to update"); return; }
    toast.success("Profile updated!");
    setIsEditing(false);
    refreshProfile();
  };

  const toggleLike = async (postId: string) => {
    if (!user) return;
    const { data: existing } = await supabase
      .from('post_likes')
      .select('id')
      .eq('post_id', postId)
      .eq('user_id', user.id)
      .maybeSingle();
    
    if (existing) {
      await supabase.from('post_likes').delete().eq('id', existing.id);
    } else {
      await supabase.from('post_likes').insert({ post_id: postId, user_id: user.id });
    }
    fetchPosts();
  };

  const role = profile?.role || 'job_seeker';
  const rc = roleConfig[role as keyof typeof roleConfig];
  const RoleIcon = rc.icon;

  const initials = (profile?.full_name || "U").split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);

  return (
    <div className="container py-8">
      {/* Header */}
      <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-card mb-8">
        <div className="h-32 gradient-primary relative">
          <div className="absolute inset-0 opacity-30 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIxIiBmaWxsPSJ3aGl0ZSIgb3BhY2l0eT0iMC4zIi8+PC9zdmc+')]" />
        </div>
        <div className="px-8 pb-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between -mt-12">
            <div className="flex items-end gap-4">
              <div className="h-24 w-24 rounded-2xl border-4 border-card bg-secondary flex items-center justify-center font-display text-3xl font-bold text-foreground">
                {initials}
              </div>
              <div className="mb-1">
                <div className="flex items-center gap-2">
                  <h1 className="font-display text-2xl font-bold">{profile?.full_name || "Your Name"}</h1>
                  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${rc.color}`}>
                    <RoleIcon className="h-3 w-3" /> {rc.label}
                  </span>
                </div>
                <p className="text-primary font-medium">{profile?.headline || "Add your headline"}</p>
              </div>
            </div>
            <button onClick={() => setIsEditing(!isEditing)}
              className="mt-4 sm:mt-0 inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-4 py-2 text-sm font-medium transition-colors hover:bg-secondary/80">
              <Edit3 className="h-4 w-4" /> {isEditing ? "Cancel" : "Edit Profile"}
            </button>
          </div>
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-muted-foreground">
            {profile?.location && <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {profile.location}</span>}
            <span className="flex items-center gap-1.5"><Mail className="h-4 w-4" /> {user?.email}</span>
            <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" /> Joined {new Date(user?.created_at || "").toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
          </div>
          {profile?.website && (
            <div className="mt-3 flex gap-3">
              <a href={profile.website} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-secondary p-2 text-muted-foreground hover:text-foreground transition-colors"><Globe className="h-4 w-4" /></a>
            </div>
          )}
        </div>
      </div>

      {/* Edit Form */}
      {isEditing && (
        <div className="rounded-xl border border-border bg-card p-6 shadow-card mb-8 animate-fade-in">
          <h2 className="font-display text-lg font-semibold mb-4">Edit Profile</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm text-muted-foreground">Full Name</label>
              <input value={editForm.full_name} onChange={(e) => setEditForm({ ...editForm, full_name: e.target.value })}
                className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
            </div>
            <div>
              <label className="mb-1 block text-sm text-muted-foreground">Headline</label>
              <input value={editForm.headline} onChange={(e) => setEditForm({ ...editForm, headline: e.target.value })}
                className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
            </div>
            <div>
              <label className="mb-1 block text-sm text-muted-foreground">Location</label>
              <input value={editForm.location} onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
            </div>
            <div>
              <label className="mb-1 block text-sm text-muted-foreground">Website</label>
              <input value={editForm.website} onChange={(e) => setEditForm({ ...editForm, website: e.target.value })}
                className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-sm text-muted-foreground">Bio</label>
              <textarea value={editForm.bio} onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })} rows={3}
                className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none" />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-sm text-muted-foreground">Skills (comma separated)</label>
              <input value={editForm.skills} onChange={(e) => setEditForm({ ...editForm, skills: e.target.value })}
                className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
            </div>
          </div>
          <button onClick={saveProfile} className="mt-4 gradient-primary rounded-lg px-6 py-2 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90">
            Save Changes
          </button>
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Left - Feed */}
        <div className="lg:col-span-2 space-y-6">
          {/* Recruiter: Job Applications Dashboard */}
          {role === 'recruiter' && recruiterJobs.length > 0 && (
            <div className="rounded-xl border border-border bg-card p-6 shadow-card">
              <h2 className="font-display text-lg font-semibold mb-4 flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" /> Job Applications Dashboard
              </h2>
              <p className="text-sm text-muted-foreground mb-4">
                Total: {recruiterJobs.reduce((s, j) => s + j.applications.length, 0)} applicants across {recruiterJobs.length} jobs
              </p>
              <div className="space-y-4">
                {recruiterJobs.map((job) => (
                  <div key={job.id} className="rounded-lg border border-border overflow-hidden">
                    <button
                      onClick={() => setExpandedJob(expandedJob === job.id ? null : job.id)}
                      className="w-full flex items-center justify-between p-4 bg-secondary/50 hover:bg-secondary transition-colors text-left"
                    >
                      <div>
                        <p className="font-medium text-sm">{job.title}</p>
                        <p className="text-xs text-muted-foreground">{job.company} • {job.location} • {job.job_type}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                        <Users className="h-3 w-3" /> {job.applications.length} applicant{job.applications.length !== 1 ? 's' : ''}
                      </span>
                    </button>
                    {expandedJob === job.id && (
                      <div className="p-4 space-y-3">
                        {job.applications.length === 0 ? (
                          <p className="text-sm text-muted-foreground text-center py-2">No applications yet</p>
                        ) : (
                          job.applications.map((app) => (
                            <div key={app.id} className="flex items-start gap-3 rounded-lg border border-border p-3">
                              <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                                {(app.applicant_profile?.full_name || "?").charAt(0).toUpperCase()}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between gap-2">
                                  <p className="font-medium text-sm truncate">{app.applicant_profile?.full_name || "Unknown"}</p>
                                  <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${
                                    app.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500' :
                                    app.status === 'accepted' ? 'bg-green-500/10 text-green-500' :
                                    app.status === 'rejected' ? 'bg-red-500/10 text-red-500' :
                                    'bg-muted text-muted-foreground'
                                  }`}>{app.status}</span>
                                </div>
                                {app.applicant_profile?.headline && (
                                  <p className="text-xs text-muted-foreground truncate">{app.applicant_profile.headline}</p>
                                )}
                                {app.cover_letter && (
                                  <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                                    <FileText className="inline h-3 w-3 mr-1" />{app.cover_letter}
                                  </p>
                                )}
                                <p className="mt-1 text-xs text-muted-foreground flex items-center gap-1">
                                  <Clock className="h-3 w-3" /> Applied {new Date(app.created_at).toLocaleDateString()}
                                </p>
                                {app.status === 'pending' && (
                                  <div className="mt-2 flex gap-2">
                                    <button
                                      onClick={() => updateApplicationStatus(app.id, 'accepted')}
                                      className="inline-flex items-center gap-1 rounded-md bg-green-500/10 px-2.5 py-1 text-xs font-medium text-green-500 hover:bg-green-500/20 transition-colors"
                                    >
                                      <CheckCircle className="h-3 w-3" /> Accept
                                    </button>
                                    <button
                                      onClick={() => updateApplicationStatus(app.id, 'rejected')}
                                      className="inline-flex items-center gap-1 rounded-md bg-red-500/10 px-2.5 py-1 text-xs font-medium text-red-500 hover:bg-red-500/20 transition-colors"
                                    >
                                      <XCircle className="h-3 w-3" /> Reject
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* About */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-card">
            <h2 className="font-display text-lg font-semibold mb-3">About</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {profile?.bio || "Tell the world about yourself. Add a bio to share what makes you unique."}
            </p>
          </div>

          {/* Create Post */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-card">
            <h2 className="font-display text-lg font-semibold mb-4">Share an Update</h2>
            <textarea value={newPost} onChange={(e) => setNewPost(e.target.value)} rows={3}
              placeholder={role === 'recruiter' ? "Share a company update, achievement, or hiring news..." : "Share your achievements, projects, or career milestones..."}
              className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none" />
            
            {(postType === 'photo' || postType === 'video') && (
              <input value={mediaUrl} onChange={(e) => setMediaUrl(e.target.value)}
                placeholder={postType === 'photo' ? "Paste image URL..." : "Paste video URL (YouTube, etc.)..."}
                className="mt-2 w-full rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
            )}

            <div className="mt-3 flex items-center justify-between">
              <div className="flex gap-2">
                {[
                  { type: "photo", icon: Image, label: "Photo" },
                  { type: "video", icon: Video, label: "Video" },
                  { type: "achievement", icon: Trophy, label: "Achievement" },
                ].map(({ type, icon: Icon, label }) => (
                  <button key={type} onClick={() => setPostType(postType === type ? "text" : type)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      postType === type ? "bg-primary/10 text-primary" : "bg-secondary text-muted-foreground hover:text-foreground"
                    }`}>
                    <Icon className="h-3.5 w-3.5" /> {label}
                  </button>
                ))}
              </div>
              <button onClick={createPost} disabled={!newPost.trim()}
                className="gradient-primary inline-flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 disabled:opacity-50">
                <Send className="h-3.5 w-3.5" /> Post
              </button>
            </div>
          </div>

          {/* Posts Feed */}
          {posts.map((post) => (
            <div key={post.id} className="rounded-xl border border-border bg-card p-6 shadow-card animate-fade-in">
              <div className="flex items-start gap-3 mb-4">
                <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center font-display font-bold text-sm text-foreground">
                  {initials}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm">{profile?.full_name}</span>
                    {post.post_type === 'achievement' && <Trophy className="h-4 w-4 text-accent" />}
                  </div>
                  <p className="text-xs text-muted-foreground">{profile?.headline} • {new Date(post.created_at).toLocaleDateString()}</p>
                </div>
              </div>
              <p className="text-sm text-foreground leading-relaxed mb-4">{post.content}</p>
              
              {post.media_url && post.post_type === 'photo' && (
                <img src={post.media_url} alt="" className="rounded-lg w-full max-h-96 object-cover mb-4" />
              )}
              {post.media_url && post.post_type === 'video' && (
                <div className="rounded-lg overflow-hidden mb-4 aspect-video">
                  <iframe src={post.media_url.replace('watch?v=', 'embed/')} className="w-full h-full" allowFullScreen />
                </div>
              )}

              <div className="flex items-center gap-4 pt-3 border-t border-border">
                <button onClick={() => toggleLike(post.id)}
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <ThumbsUp className="h-4 w-4" /> Like {post.likes_count > 0 && `(${post.likes_count})`}
                </button>
                <button className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <MessageCircle className="h-4 w-4" /> Comment
                </button>
              </div>
            </div>
          ))}

          {posts.length === 0 && (
            <div className="rounded-xl border border-border bg-card p-12 text-center shadow-card">
              <p className="text-muted-foreground">No posts yet. Share your first update!</p>
            </div>
          )}
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Skills */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-card">
            <h2 className="font-display text-lg font-semibold mb-4">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {(profile?.skills || []).length > 0 ? (
                profile!.skills!.map((skill) => (
                  <span key={skill} className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm text-primary">{skill}</span>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">Add skills to showcase your expertise</p>
              )}
            </div>
          </div>

          {/* Role-specific info */}
          {role === 'recruiter' && (
            <div className="rounded-xl border border-border bg-card p-6 shadow-card">
              <h2 className="font-display text-lg font-semibold mb-4">Recruiter Tools</h2>
              <div className="space-y-3">
                <a href="/jobs" className="flex items-center gap-3 rounded-lg bg-secondary p-3 text-sm hover:bg-secondary/80 transition-colors">
                  <Briefcase className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Post a Job</p>
                    <p className="text-xs text-muted-foreground">Find the best talent</p>
                  </div>
                </a>
                <a href="/jobs" className="flex items-center gap-3 rounded-lg bg-secondary p-3 text-sm hover:bg-secondary/80 transition-colors">
                  <Users className="h-5 w-5 text-accent" />
                  <div>
                    <p className="font-medium">View Applicants</p>
                    <p className="text-xs text-muted-foreground">Review applications</p>
                  </div>
                </a>
              </div>
            </div>
          )}

          {(role === 'student' || role === 'job_seeker') && (
            <div className="rounded-xl border border-border bg-card p-6 shadow-card">
              <h2 className="font-display text-lg font-semibold mb-4">
                {role === 'student' ? 'Student Dashboard' : 'Job Seeker Tools'}
              </h2>
              <div className="space-y-3">
                <a href="/jobs" className="flex items-center gap-3 rounded-lg bg-secondary p-3 text-sm hover:bg-secondary/80 transition-colors">
                  <Briefcase className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">{role === 'student' ? 'Find Internships' : 'Browse Jobs'}</p>
                    <p className="text-xs text-muted-foreground">Discover opportunities</p>
                  </div>
                </a>
                <a href="/resume-builder" className="flex items-center gap-3 rounded-lg bg-secondary p-3 text-sm hover:bg-secondary/80 transition-colors">
                  <Edit3 className="h-5 w-5 text-accent" />
                  <div>
                    <p className="font-medium">Build Resume</p>
                    <p className="text-xs text-muted-foreground">Create ATS-optimized resume</p>
                  </div>
                </a>
              </div>
            </div>
          )}

          {/* Profile Stats */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-card">
            <h2 className="font-display text-lg font-semibold mb-4">Profile Stats</h2>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Posts</span>
                <span className="font-medium">{posts.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Likes</span>
                <span className="font-medium">{posts.reduce((sum, p) => sum + p.likes_count, 0)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
