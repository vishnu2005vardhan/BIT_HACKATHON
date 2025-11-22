import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Navbar } from "@/components/Navbar";
import { GlassCard } from "@/components/GlassCard";
import { useToast } from "@/hooks/use-toast";
import {
  Sparkles,
  Clock,
  DollarSign,
  User,
  MessageSquare,
  Send,
  ArrowLeft
} from "lucide-react";

const ExpertsApply = () => {
  const { toast } = useToast();
  const [selectedProblem, setSelectedProblem] = useState<number | null>(null);
  const [proposalText, setProposalText] = useState("");

  // Mock data for available problems
  const [availableProblems] = useState([
    {
      id: 1,
      title: "React Performance Optimization",
      description: "Need help optimizing a React app with slow rendering times. The app has complex state management and multiple re-renders. Looking for someone experienced in React hooks, memoization, and performance profiling.",
      budget: 600,
      deadline: "2024-02-18",
      skills: ["React", "Performance", "JavaScript"],
      poster: "TechCorp Inc.",
      posterRating: 4.8,
      milestones: [
        "Performance analysis and profiling",
        "Implement optimization strategies",
        "Testing and validation"
      ]
    },
    {
      id: 2,
      title: "API Integration & Testing",
      description: "Integrate third-party APIs and write comprehensive tests. Need to connect to payment gateway, email service, and analytics API. Must include proper error handling and logging.",
      budget: 450,
      deadline: "2024-02-22",
      skills: ["API", "Testing", "Node.js"],
      poster: "StartupXYZ",
      posterRating: 4.6,
      milestones: [
        "API integration setup",
        "Error handling and logging",
        "Comprehensive testing"
      ]
    },
    {
      id: 3,
      title: "Database Schema Design",
      description: "Design and implement database schema for e-commerce platform. Need to handle products, orders, users, and inventory. Consider scalability and performance.",
      budget: 800,
      deadline: "2024-02-25",
      skills: ["Database", "PostgreSQL", "MongoDB"],
      poster: "EcomSolutions",
      posterRating: 4.9,
      milestones: [
        "Schema design and planning",
        "Implementation and migration",
        "Performance optimization"
      ]
    }
  ]);

  const handleSubmitProposal = (problemId: number) => {
    if (!proposalText.trim()) {
      toast({
        title: "Error",
        description: "Please write a proposal before submitting.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Success",
      description: "Proposal submitted successfully!",
    });

    setProposalText("");
    setSelectedProblem(null);
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link to="/expert-dashboard" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-4">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold mb-2">Apply to Problems</h1>
          <p className="text-foreground/70">Find problems that match your skills and submit proposals</p>
        </div>

        {/* Recommended for You */}
        <GlassCard className="mb-8 p-6">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-semibold">Recommended for You</h2>
          </div>
          <p className="text-foreground/70 mb-4">Based on your GitHub skills and past projects</p>
        </GlassCard>

        {/* Available Problems */}
        <div className="space-y-6">
          {availableProblems.map((problem) => (
            <Card key={problem.id} className="overflow-hidden">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-primary" />
                      {problem.title}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-4 mt-2">
                      <span>Posted by {problem.poster}</span>
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        <span>{problem.posterRating} ★</span>
                      </div>
                      <span>Budget: ${problem.budget}</span>
                      <span>Deadline: {problem.deadline}</span>
                    </CardDescription>
                  </div>
                  <Badge variant="secondary">Open</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-foreground/80 mb-4">{problem.description}</p>

                <div className="mb-4">
                  <h4 className="font-semibold mb-2">Required Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {problem.skills.map((skill) => (
                      <Badge key={skill} variant="outline">{skill}</Badge>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="font-semibold mb-2">Suggested Milestones</h4>
                  <div className="space-y-2">
                    {problem.milestones.map((milestone, index) => (
                      <div key={index} className="flex items-center gap-2 p-2 bg-muted rounded">
                        <span className="text-sm font-medium">{index + 1}.</span>
                        <span className="text-sm">{milestone}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {selectedProblem === problem.id ? (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor={`proposal-${problem.id}`}>Your Proposal</Label>
                      <Textarea
                        id={`proposal-${problem.id}`}
                        value={proposalText}
                        onChange={(e) => setProposalText(e.target.value)}
                        placeholder="Describe your approach, timeline, and why you're the right expert for this job..."
                        rows={6}
                        className="mt-2"
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={() => handleSubmitProposal(problem.id)}
                        disabled={!proposalText.trim()}
                      >
                        <Send className="w-4 h-4 mr-2" />
                        Submit Proposal
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setSelectedProblem(null);
                          setProposalText("");
                        }}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      onClick={() => setSelectedProblem(problem.id)}
                    >
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Write Proposal
                    </Button>
                    <Button variant="outline">
                      View Details
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExpertsApply;
