import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { GlassCard } from "@/components/GlassCard";
import {
  Code2,
  Shield,
  Zap,
  Users,
  CheckCircle,
  Star,
  ArrowRight,
  Sparkles,
  Database,
  Cloud,
  Lock,
  TrendingUp
} from "lucide-react";

const Index = () => {
  const [selectedRole, setSelectedRole] = useState<"help" | "expert" | null>(null);

  const skills = [
    "Frontend", "Backend", "Cloud", "DevOps", "Data Science", "AI/ML", "Cybersecurity", "Python", "React", "APIs", "Node.js", "AWS", "Docker", "Kubernetes", "MongoDB", "PostgreSQL"
  ];

  const features = [
    {
      icon: Shield,
      title: "Escrow Protection",
      description: "Your funds are secured until work is completed and approved"
    },
    {
      icon: Users,
      title: "Verified Experts",
      description: "All experts verified through LinkedIn, GitHub, and LeetCode"
    },
    {
      icon: Zap,
      title: "Milestone-Based",
      description: "Break complex problems into milestones with transparent progress"
    },
    {
      icon: CheckCircle,
      title: "Quality Guaranteed",
      description: "Review and approve each milestone before releasing payment"
    }
  ];

  const stats = [
    { value: "10K+", label: "Problems Solved" },
    { value: "5K+", label: "Expert Developers" },
    { value: "98%", label: "Success Rate" },
    { value: "24/7", label: "Support" }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }}></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-accent/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "4s" }}></div>
        </div>

        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Project Name */}
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm animate-fade-in">
              <Sparkles className="w-4 h-4 text-primary animate-glow" />
              <span>SkillBridge AI</span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-7xl font-bold leading-tight animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Get your IT problems solved by verified experts.
              <br />
              <span className="gradient-text">Safe. Transparent. Milestone-based.</span>
            </h1>

            {/* Roles Selector */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <Button
                variant={selectedRole === "help" ? "hero" : "outline"}
                size="lg"
                onClick={() => setSelectedRole("help")}
                className="gap-2"
              >
                I Need Help
              </Button>
              <Button
                variant={selectedRole === "expert" ? "hero" : "outline"}
                size="lg"
                onClick={() => setSelectedRole("expert")}
                className="gap-2"
              >
                I'm an Expert
              </Button>
            </div>

            {/* Get Started Button */}
            {selectedRole && (
              <div className="animate-fade-in" style={{ animationDelay: "0.3s" }}>
                <Link to={selectedRole === "help" ? "/post-problem" : "/auth?expert=true"}>
                  <Button variant="hero" size="lg" className="gap-2">
                    Get Started
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
              </div>
            )}

            {/* Skill Cloud */}
            <div className="py-12 animate-fade-in" style={{ animationDelay: "0.4s" }}>
              <div className="flex flex-wrap justify-center gap-4">
                {skills.map((skill, index) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm animate-pulse"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 animate-fade-in" style={{ animationDelay: "0.5s" }}>
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.value}</div>
                  <div className="text-sm text-foreground/60">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent to-card/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose <span className="gradient-text">SkillBridge AI</span>
            </h2>
            <p className="text-foreground/70 text-lg">
              The safest and most efficient way to solve technical challenges
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <GlassCard key={index}>
                <div className="p-3 rounded-xl bg-gradient-primary w-fit mb-4 glow-primary">
                  <feature.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-foreground/70">{feature.description}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How It <span className="gradient-text">Works</span>
            </h2>
            <p className="text-foreground/70 text-lg">
              Get your problem solved in four simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              { step: "01", title: "Post Problem", desc: "Describe your technical challenge with details and budget" },
              { step: "02", title: "Get Proposals", desc: "Receive proposals from verified experts with their approach" },
              { step: "03", title: "Track Progress", desc: "Monitor milestone completion with transparent communication" },
              { step: "04", title: "Review & Pay", desc: "Approve work and release payment securely through escrow" }
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="text-6xl font-bold text-primary/20 mb-4">{item.step}</div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-foreground/70">{item.desc}</p>
                {index < 3 && (
                  <ArrowRight className="hidden md:block absolute top-8 -right-8 w-6 h-6 text-primary/50" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent to-card/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Trusted by <span className="gradient-text">Developers</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                name: "Sarah Chen",
                role: "Full Stack Developer",
                content: "Found an amazing React expert who solved my state management issue in hours. The milestone system gave me complete confidence.",
                rating: 5
              },
              {
                name: "Marcus Johnson",
                role: "Startup CTO",
                content: "SkillBridge AI saved our product launch. We got expert DevOps help exactly when needed, with transparent pricing.",
                rating: 5
              },
              {
                name: "Priya Sharma",
                role: "Mobile Developer",
                content: "As an expert on the platform, I love the quality of projects and the secure payment system. It's a win-win.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <GlassCard key={index}>
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground/80 mb-4">"{testimonial.content}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-primary"></div>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-foreground/60">{testimonial.role}</div>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-border/50">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-primary" />
              <span className="text-xl font-bold gradient-text">SkillBridge AI</span>
            </div>
            <div className="flex gap-6 text-sm text-foreground/60">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-primary transition-colors">Contact</a>
            </div>
            <div className="text-sm text-foreground/60">
              © 2025 SkillBridge AI. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
