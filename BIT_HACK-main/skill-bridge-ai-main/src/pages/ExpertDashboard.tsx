 import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Navbar } from "@/components/Navbar";
import { GlassCard } from "@/components/GlassCard";
import { useToast } from "@/hooks/use-toast";
import {
  Plus,
  DollarSign,
  Star,
  CheckCircle,
  Clock,
  AlertCircle,
  Sparkles,
  MessageSquare,
  TrendingUp,
  Github,
  Linkedin,
  Code,
  Briefcase,
  Award
} from "lucide-react";

const ExpertDashboard = () => {
  const { toast } = useToast();

  // Mock data
  const [profileCompletion] = useState({
    github: true,
    linkedin: false,
    skills: true,
    experience: false,
    certifications: false
  });

  const [earnings] = useState(3200);
  const [rating] = useState(4.8);
  const [completedProjects] = useState(12);

  const [availableProblems] = useState([
    {
      id: 1,
      title: "React Performance Optimization",
      description: "Need help optimizing a React app with slow rendering times",
      budget: 600,
      deadline: "2024-02-18",
      skills: ["React", "Performance", "JavaScript"],
      poster: "TechCorp Inc."
    },
    {
      id: 2,
      title: "API Integration & Testing",
      description: "Integrate third-party APIs and write comprehensive tests",
      budget: 450,
      deadline: "2024-02-22",
      skills: ["API", "Testing", "Node.js"],
      poster: "StartupXYZ"
    },
    {
      id: 3,
      title: "Database Schema Design",
      description: "Design and implement database schema for e-commerce platform",
      budget: 800,
      deadline: "2024-02-25",
      skills: ["Database", "PostgreSQL", "MongoDB"],
      poster: "EcomSolutions"
    }
  ]);

  const [myProposals] = useState([
    {
      id: 1,
      problemTitle: "Mobile App UI Redesign",
      status: "pending",
      budget: 700,
      submittedDate: "2024-01-28",
      client: "AppDev Co."
    },
    {
      id: 2,
      problemTitle: "Cloud Migration Strategy",
      status: "accepted",
      budget: 1200,
      submittedDate: "2024-01-25",
      client: "CloudTech Ltd."
    }
  ]);

  const completionPercentage = Object.values(profileCompletion).filter(Boolean).length / Object.keys(profileCompletion).length * 100;

  const recommendedForYou = availableProblems.filter(problem =>
    problem.skills.some(skill => ["React", "JavaScript", "API", "Node.js"].includes(skill))
  );

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Expert Dashboard</h1>
          <p className="text-foreground/70">Find problems and manage your proposals</p>
        </div>

        {/* Profile Completion Meter */}
        <GlassCard className="mb-8 p-6">
          <div className="flex items-center gap-3 mb-4">
            <Award className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-semibold">Profile Completion</h2>
          </div>
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-2">
              <span>Complete your profile to get more opportunities</span>
              <span>{Math.round(completionPercentage)}%</span>
            </div>
            <Progress value={completionPercentage} className="h-2" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className={`flex items-center gap-2 p-3 rounded-lg ${profileCompletion.github ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
              <Github className="w-4 h-4" />
              <span className="text-xs">GitHub</span>
            </div>
            <div className={`flex items-center gap-2 p-3 rounded-lg ${profileCompletion.linkedin ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
              <Linkedin className="w-4 h-4" />
              <span className="text-xs">LinkedIn</span>
            </div>
            <div className={`flex items-center gap-2 p-3 rounded-lg ${profileCompletion.skills ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
              <Code className="w-4 h-4" />
              <span className="text-xs">Skills</span>
            </div>
            <div className={`flex items-center gap-2 p-3 rounded-lg ${profileCompletion.experience ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
              <Briefcase className="w-4 h-4" />
              <span className="text-xs">Experience</span>
            </div>
            <div className={`flex items-center gap-2 p-3 rounded-lg ${profileCompletion.certifications ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
              <Award className="w-4 h-4" />
              <span className="text-xs">Certifications</span>
            </div>
          </div>
        </GlassCard>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <GlassCard className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <DollarSign className="w-8 h-8 text-green-600" />
              <div>
                <h3 className="text-xl font-semibold">${earnings}</h3>
                <p className="text-sm text-foreground/60">Total Earnings</p>
              </div>
            </div>
            <p className="text-foreground/70">Escrow-released funds</p>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <Star className="w-8 h-8 text-yellow-600" />
              <div>
                <h3 className="text-xl font-semibold">{rating}</h3>
                <p className="text-sm text-foreground/60">Average Rating</p>
              </div>
            </div>
            <p className="text-foreground/70">From {completedProjects} projects</p>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle className="w-8 h-8 text-blue-600" />
              <div>
                <h3 className="text-xl font-semibold">{completedProjects}</h3>
                <p className="text-sm text-foreground/60">Projects Completed</p>
              </div>
            </div>
            <p className="text-foreground/70">Successfully delivered</p>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="w-8 h-8 text-purple-600" />
              <div>
                <h3 className="text-xl font-semibold">{myProposals.filter(p => p.status === 'accepted').length}</h3>
                <p className="text-sm text-foreground/60">Active Projects</p>
              </div>
            </div>
            <p className="text-foreground/70">Currently working on</p>
          </GlassCard>
        </div>

        {/* Recommended for You */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            Recommended for You
          </h2>
          <p className="text-foreground/70 mb-4">Based on your GitHub skills and past projects</p>
          <div className="grid gap-6">
            {recommendedForYou.map((problem) => (
              <Card key={problem.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>{problem.title}</CardTitle>
                      <CardDescription>
                        Posted by {problem.poster} • Budget: ${problem.budget} • Deadline: {problem.deadline}
                      </CardDescription>
                    </div>
                    <Badge variant="secondary">Recommended</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/80 mb-4">{problem.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {problem.skills.map((skill) => (
                      <Badge key={skill} variant="outline">{skill}</Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                    <Button size="sm">
                      Submit Proposal
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* All Available Problems */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6">All Available Problems</h2>
          <div className="grid gap-6">
            {availableProblems.map((problem) => (
              <Card key={problem.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>{problem.title}</CardTitle>
                      <CardDescription>
                        Posted by {problem.poster} • Budget: ${problem.budget} • Deadline: {problem.deadline}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/80 mb-4">{problem.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {problem.skills.map((skill) => (
                      <Badge key={skill} variant="outline">{skill}</Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                    <Link to="/experts-apply">
                      <Button size="sm">
                        Apply Now
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* My Proposals */}
        <div>
          <h2 className="text-2xl font-bold mb-6">My Proposals</h2>
          <div className="grid gap-4">
            {myProposals.map((proposal) => (
              <GlassCard key={proposal.id} className="p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold">{proposal.problemTitle}</h3>
                    <p className="text-sm text-foreground/70">Client: {proposal.client}</p>
                    <p className="text-sm text-foreground/70">Budget: ${proposal.budget} • Submitted: {proposal.submittedDate}</p>
                  </div>
                  <Badge className={
                    proposal.status === 'accepted' ? 'bg-green-100 text-green-800' :
                    proposal.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }>
                    {proposal.status}
                  </Badge>
                </div>
                <div className="flex gap-2 mt-4">
                  <Link to="/chat">
                    <Button variant="outline" size="sm">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Chat
                    </Button>
                  </Link>
                  <Link to="/milestone-workflow">
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </Link>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpertDashboard;
