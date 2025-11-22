import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { GlassCard } from "@/components/GlassCard";
import PostProblemForm from "@/components/PostProblemForm";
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
  TrendingUp,
  Plus,
  Lightbulb
} from "lucide-react";

const PostProblem = () => {
  const [showForm, setShowForm] = useState(false);

  const categories = [
    { name: "Frontend", icon: Code2, color: "text-primary" },
    { name: "Backend", icon: Database, color: "text-secondary" },
    { name: "DevOps", icon: Cloud, color: "text-accent" },
    { name: "Cloud", icon: Zap, color: "text-primary" },
    { name: "Data Science", icon: TrendingUp, color: "text-secondary" },
    { name: "Cybersecurity", icon: Lock, color: "text-accent" },
  ];

  const suggestedMilestones = [
    "UI/UX Design & Implementation",
    "API Development & Integration",
    "Database Design & Setup",
    "Testing & Quality Assurance",
    "Deployment & Documentation"
  ];

  if (showForm) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <Button
              variant="outline"
              onClick={() => setShowForm(false)}
              className="mb-4"
            >
              ← Back to Categories
            </Button>
            <h1 className="text-3xl font-bold mb-2">Post Your Problem</h1>
            <p className="text-foreground/70">Get help from verified IT experts</p>
          </div>
          <PostProblemForm onClose={() => setShowForm(false)} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent to-card/30">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Post Your <span className="gradient-text">IT Problem</span>
          </h1>
          <p className="text-xl text-foreground/70 mb-8 max-w-2xl mx-auto">
            Connect with verified experts who can solve your technical challenges with milestone-based delivery and escrow protection.
          </p>
          <Button
            size="lg"
            onClick={() => setShowForm(true)}
            className="gap-2"
          >
            <Plus className="w-5 h-5" />
            Post New Problem
          </Button>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Browse by <span className="gradient-text">Category</span>
            </h2>
            <p className="text-foreground/70 text-lg">
              Find experts in your specific technology stack
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
            {categories.map((category, index) => (
              <GlassCard
                key={index}
                className="text-center cursor-pointer group hover:scale-105 transition-transform"
                onClick={() => setShowForm(true)}
              >
                <category.icon className={`w-12 h-12 mx-auto mb-3 ${category.color} group-hover:scale-110 transition-transform`} />
                <h3 className="font-semibold">{category.name}</h3>
              </GlassCard>
            ))}
          </div>

          {/* Auto-generate Milestones Feature */}
          <GlassCard className="p-8 text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Lightbulb className="w-8 h-8 text-primary" />
              <h3 className="text-2xl font-bold">Auto-Generate Milestones</h3>
            </div>
            <p className="text-foreground/70 mb-6 max-w-2xl mx-auto">
              Our AI suggests structured milestones for your project to ensure clear deliverables and smooth progress tracking.
            </p>
            <div className="grid md:grid-cols-5 gap-4 mb-6">
              {suggestedMilestones.map((milestone, index) => (
                <div key={index} className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                  <div className="text-sm font-medium text-primary mb-2">Milestone {index + 1}</div>
                  <p className="text-sm text-foreground/80">{milestone}</p>
                </div>
              ))}
            </div>
            <Button
              size="lg"
              onClick={() => setShowForm(true)}
              className="gap-2"
            >
              <Sparkles className="w-5 h-5" />
              Create Your Problem
            </Button>
          </GlassCard>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent to-card/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How <span className="gradient-text">Posting</span> Works
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              { step: "01", title: "Describe Your Problem", desc: "Provide detailed requirements and select your tech stack" },
              { step: "02", title: "Set Budget & Milestones", desc: "Define payment milestones for transparent delivery" },
              { step: "03", title: "Receive Proposals", desc: "Get proposals from verified experts matching your needs" },
              { step: "04", title: "Track Progress", desc: "Monitor work completion and approve each milestone" }
            ].map((item, index) => (
              <div key={index} className="relative text-center">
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

export default PostProblem;
