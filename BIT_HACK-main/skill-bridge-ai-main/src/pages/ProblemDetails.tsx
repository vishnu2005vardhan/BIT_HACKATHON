import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Navbar } from "@/components/Navbar";
import { GlassCard } from "@/components/GlassCard";
import {
  Calendar,
  DollarSign,
  Clock,
  MapPin,
  User,
  MessageSquare,
  Star,
  CheckCircle,
  AlertCircle,
  ArrowLeft,
  ExternalLink,
  Trophy,
  Briefcase
} from "lucide-react";

const ProblemDetails = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState<'overview' | 'applications' | 'milestones'>('overview');

  // Mock problem data
  const problem = {
    id: 1,
    title: "E-commerce Platform Development",
    description: "Need a full-stack developer to build a modern e-commerce platform with React frontend and Node.js backend. The platform should include user authentication, product catalog, shopping cart, payment integration, and admin dashboard.",
    budget: 15000,
    budgetType: "fixed",
    category: "Web Development",
    subcategory: "Full Stack",
    skills: ["React", "Node.js", "MongoDB", "Stripe", "AWS"],
    difficulty: "Advanced",
    duration: "3-4 months",
    postedDate: "2024-01-15",
    deadline: "2024-02-15",
    status: "open",
    client: {
      name: "TechCorp Inc.",
      avatar: "/api/placeholder/50/50",
      rating: 4.8,
      totalProjects: 23,
      location: "San Francisco, CA",
      memberSince: "2020-05-10"
    },
    milestones: [
      {
        id: 1,
        title: "Project Setup & Planning",
        description: "Set up development environment, create project structure, and define technical specifications",
        budget: 2000,
        duration: "1 week",
        status: "pending",
        deliverables: ["Project setup", "Technical documentation", "Database schema"]
      },
      {
        id: 2,
        title: "Frontend Development",
        description: "Build responsive React frontend with product catalog, user authentication, and shopping cart",
        budget: 5000,
        duration: "4 weeks",
        status: "pending",
        deliverables: ["User authentication", "Product catalog", "Shopping cart", "Responsive design"]
      },
      {
        id: 3,
        title: "Backend API Development",
        description: "Create RESTful API with user management, product management, and order processing",
        budget: 4000,
        duration: "3 weeks",
        status: "pending",
        deliverables: ["User API", "Product API", "Order API", "Payment integration"]
      },
      {
        id: 4,
        title: "Admin Dashboard",
        description: "Build admin dashboard for managing products, orders, and analytics",
        budget: 2500,
        duration: "2 weeks",
        status: "pending",
        deliverables: ["Admin panel", "Analytics dashboard", "Order management"]
      },
      {
        id: 5,
        title: "Testing & Deployment",
        description: "Comprehensive testing, bug fixes, and deployment to production",
        budget: 1500,
        duration: "1 week",
        status: "pending",
        deliverables: ["Unit tests", "Integration tests", "Production deployment"]
      }
    ],
    applications: [
      {
        id: 1,
        expert: {
          name: "John Doe",
          avatar: "/api/placeholder/40/40",
          rating: 4.9,
          completedProjects: 89,
          hourlyRate: 75
        },
        bidAmount: 14500,
        duration: "12 weeks",
        proposal: "I have extensive experience building e-commerce platforms. I've worked with React and Node.js for 5+ years and have successfully delivered similar projects.",
        skills: ["React", "Node.js", "MongoDB", "AWS"],
        appliedDate: "2024-01-16",
        status: "shortlisted"
      },
      {
        id: 2,
        expert: {
          name: "Sarah Wilson",
          avatar: "/api/placeholder/40/40",
          rating: 4.7,
          completedProjects: 67,
          hourlyRate: 65
        },
        bidAmount: 15200,
        duration: "14 weeks",
        proposal: "Full-stack developer with 4 years of experience. Specialize in e-commerce solutions and have worked with Stripe integration.",
        skills: ["React", "Node.js", "PostgreSQL", "Stripe"],
        appliedDate: "2024-01-17",
        status: "pending"
      },
      {
        id: 3,
        expert: {
          name: "Mike Chen",
          avatar: "/api/placeholder/40/40",
          rating: 4.6,
          completedProjects: 45,
          hourlyRate: 70
        },
        bidAmount: 13800,
        duration: "11 weeks",
        proposal: "Experienced developer ready to deliver high-quality e-commerce solution. Strong background in React and modern web technologies.",
        skills: ["React", "Express.js", "MongoDB", "AWS"],
        appliedDate: "2024-01-18",
        status: "pending"
      }
    ],
    requirements: [
      "3+ years of React experience",
      "2+ years of Node.js experience",
      "Experience with MongoDB or similar NoSQL database",
      "Knowledge of payment gateway integration (Stripe preferred)",
      "AWS or similar cloud platform experience",
      "Understanding of RESTful API design",
      "Experience with version control (Git)"
    ],
    attachments: [
      { name: "project_requirements.pdf", size: "2.3 MB", type: "PDF" },
      { name: "design_mockups.zip", size: "15.7 MB", type: "ZIP" },
      { name: "existing_website_screenshots.png", size: "1.8 MB", type: "PNG" }
    ]
  };

  const totalBudget = problem.milestones.reduce((sum, m) => sum + m.budget, 0);
  const completedBudget = problem.milestones.filter(m => m.status === 'completed').reduce((sum, m) => sum + m.budget, 0);
  const progressPercentage = (completedBudget / totalBudget) * 100;

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link to="/user-dashboard" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-4">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
        </div>

        {/* Problem Header */}
        <GlassCard className="mb-8 p-8">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <Badge variant="secondary" className="text-sm">
                  {problem.category}
                </Badge>
                <Badge variant="outline" className="text-sm">
                  {problem.difficulty}
                </Badge>
                <Badge
                  variant={problem.status === 'open' ? 'default' : 'secondary'}
                  className="text-sm"
                >
                  {problem.status}
                </Badge>
              </div>

              <h1 className="text-3xl font-bold mb-4">{problem.title}</h1>

              <div className="grid md:grid-cols-3 gap-6 mb-6">
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-green-600" />
                  <div>
                    <div className="font-semibold">${problem.budget.toLocaleString()}</div>
                    <div className="text-sm text-foreground/60">{problem.budgetType} price</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <div>
                    <div className="font-semibold">{problem.duration}</div>
                    <div className="text-sm text-foreground/60">Duration</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-purple-600" />
                  <div>
                    <div className="font-semibold">{new Date(problem.postedDate).toLocaleDateString()}</div>
                    <div className="text-sm text-foreground/60">Posted</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {problem.skills.map((skill) => (
                  <Badge key={skill} variant="outline">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex gap-3 mt-6 lg:mt-0">
              <Button variant="outline">
                <MessageSquare className="w-4 h-4 mr-2" />
                Message Client
              </Button>
              <Button>Apply Now</Button>
            </div>
          </div>

          {/* Client Info */}
          <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
            <Avatar className="w-12 h-12">
              <AvatarImage src={problem.client.avatar} alt={problem.client.name} />
              <AvatarFallback>{problem.client.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-semibold">{problem.client.name}</span>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-sm">{problem.client.rating}</span>
                </div>
                <span className="text-sm text-foreground/60">
                  ({problem.client.totalProjects} projects)
                </span>
              </div>
              <div className="flex items-center gap-4 text-sm text-foreground/60">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {problem.client.location}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Member since {new Date(problem.client.memberSince).getFullYear()}
                </div>
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Tabs */}
        <div className="flex gap-1 mb-6">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'applications', label: 'Applications' },
            { id: 'milestones', label: 'Milestones' }
          ].map((tab) => (
            <Button
              key={tab.id}
              variant={activeTab === tab.id ? 'default' : 'ghost'}
              onClick={() => setActiveTab(tab.id as any)}
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary"
            >
              {tab.label}
            </Button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Description */}
              <Card>
                <CardHeader>
                  <CardTitle>Project Description</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/80 leading-relaxed mb-6">
                    {problem.description}
                  </p>

                  {/* Requirements */}
                  <div className="mb-6">
                    <h4 className="font-semibold mb-3">Requirements</h4>
                    <ul className="space-y-2">
                      {problem.requirements.map((req, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Attachments */}
                  <div>
                    <h4 className="font-semibold mb-3">Attachments</h4>
                    <div className="space-y-2">
                      {problem.attachments.map((attachment, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-primary/10 rounded flex items-center justify-center">
                              <Briefcase className="w-4 h-4 text-primary" />
                            </div>
                            <div>
                              <div className="font-medium">{attachment.name}</div>
                              <div className="text-sm text-foreground/60">{attachment.size}</div>
                            </div>
                          </div>
                          <Button variant="ghost" size="sm">
                            <ExternalLink className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Project Stats */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Project Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-foreground/60">Applications</span>
                    <span className="font-semibold">{problem.applications.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-foreground/60">Milestones</span>
                    <span className="font-semibold">{problem.milestones.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-foreground/60">Skills Required</span>
                    <span className="font-semibold">{problem.skills.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-foreground/60">Deadline</span>
                    <span className="font-semibold text-sm">
                      {new Date(problem.deadline).toLocaleDateString()}
                    </span>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full" size="sm">
                    Apply for Project
                  </Button>
                  <Button variant="outline" className="w-full" size="sm">
                    Save Project
                  </Button>
                  <Button variant="outline" className="w-full" size="sm">
                    Share Project
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'applications' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold">Applications ({problem.applications.length})</h3>
              <Badge variant="secondary">
                {problem.applications.filter(a => a.status === 'shortlisted').length} shortlisted
              </Badge>
            </div>

            {problem.applications.map((application) => (
              <Card key={application.id}>
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-start gap-4">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={application.expert.avatar} alt={application.expert.name} />
                        <AvatarFallback>
                          {application.expert.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold">{application.expert.name}</span>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-400 fill-current" />
                            <span className="text-sm">{application.expert.rating}</span>
                          </div>
                          <Badge variant="secondary" className="text-xs">
                            {application.expert.completedProjects} projects
                          </Badge>
                        </div>
                        <div className="text-sm text-foreground/60 mb-2">
                          ${application.expert.hourlyRate}/hr • Applied {application.appliedDate}
                        </div>
                        <div className="flex flex-wrap gap-1 mb-3">
                          {application.skills.map((skill) => (
                            <Badge key={skill} variant="outline" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold text-green-600 mb-1">
                        ${application.bidAmount.toLocaleString()}
                      </div>
                      <div className="text-sm text-foreground/60 mb-2">
                        {application.duration}
                      </div>
                      <Badge
                        variant={application.status === 'shortlisted' ? 'default' : 'secondary'}
                        className="text-xs"
                      >
                        {application.status}
                      </Badge>
                    </div>
                  </div>

                  <p className="text-foreground/80 mb-4">{application.proposal}</p>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      View Profile
                    </Button>
                    <Button variant="outline" size="sm">
                      Message
                    </Button>
                    {application.status !== 'shortlisted' && (
                      <Button size="sm">
                        Shortlist
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {activeTab === 'milestones' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold">Project Milestones</h3>
              <div className="flex items-center gap-4">
                <div className="text-sm text-foreground/60">
                  Progress: {Math.round(progressPercentage)}%
                </div>
                <Progress value={progressPercentage} className="w-32 h-2" />
              </div>
            </div>

            {problem.milestones.map((milestone, index) => (
              <Card key={milestone.id}>
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-start gap-4">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-semibold text-sm">
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">{milestone.title}</h4>
                        <p className="text-sm text-foreground/60 mb-2">{milestone.description}</p>
                        <div className="flex items-center gap-4 text-sm">
                          <div className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4 text-green-600" />
                            ${milestone.budget.toLocaleString()}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4 text-blue-600" />
                            {milestone.duration}
                          </div>
                        </div>
                      </div>
                    </div>
                    <Badge
                      variant={
                        milestone.status === 'completed' ? 'default' :
                        milestone.status === 'in_progress' ? 'secondary' : 'outline'
                      }
                    >
                      {milestone.status.replace('_', ' ')}
                    </Badge>
                  </div>

                  <div className="mb-4">
                    <h5 className="font-medium mb-2">Deliverables</h5>
                    <ul className="space-y-1">
                      {milestone.deliverables.map((deliverable, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          {deliverable}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                    {milestone.status === 'pending' && (
                      <Button size="sm">
                        Start Milestone
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProblemDetails;
