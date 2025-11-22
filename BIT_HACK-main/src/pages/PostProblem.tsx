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
  TrendingUp
} from "lucide-react";

const PostProblem = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const categories = [
    { name: "Frontend", icon: Code2, color: "text-primary" },
    { name: "Backend", icon: Database, color: "text-secondary" },
    { name: "DevOps", icon: Cloud, color: "text-accent" },
    { name: "Cloud", icon: Zap, color: "text-primary" },
    { name: "Data Science", icon: TrendingUp, color: "text-secondary" },
    { name: "Cybersecurity", icon: Lock, color: "text-accent" },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Post Problem Button Section */}
      <section className="py-12 px-4">
        <div className="container mx-auto text-center">
          <Button
            onClick={() => setIsFormOpen(true)}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg"
          >
            Post a Problem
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

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => (
              <GlassCard key={index} className="text-center cursor-pointer group">
                <category.icon className={`w-12 h-12 mx-auto mb-3 ${category.color} group-hover:scale-110 transition-transform`} />
                <h3 className="font-semibold">{category.name}</h3>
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

      <PostProblemForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </div>
  );
};

export default PostProblem;
