import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Navbar } from "@/components/Navbar";
import { GlassCard } from "@/components/GlassCard";
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Calendar,
  Star,
  Trophy,
  DollarSign,
  CheckCircle,
  ExternalLink,
  MessageSquare,
  ArrowLeft
} from "lucide-react";

const ExpertProfile = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'portfolio' | 'reviews'>('overview');

  // Mock expert data
  const expert = {
    id: 1,
    name: "John Doe",
    title: "Senior Full Stack Developer",
    avatar: "/api/placeholder/150/150",
    location: "San Francisco, CA",
    email: "john.doe@example.com",
    bio: "Experienced full-stack developer with 8+ years in React, Node.js, and cloud technologies. Passionate about building scalable solutions and mentoring junior developers.",
    rating: 4.8,
    totalReviews: 127,
    completedProjects: 89,
    totalEarnings: 125000,
    responseTime: "< 2 hours",
    memberSince: "2020-03-15",
    skills: [
      "React", "TypeScript", "Node.js", "Python", "AWS", "Docker",
      "MongoDB", "PostgreSQL", "GraphQL", "Kubernetes", "CI/CD", "DevOps"
    ],
    languages: ["English (Native)", "Spanish (Conversational)"],
    hourlyRate: 75,
    availability: "Available",
    githubUrl: "https://github.com/johndoe",
    linkedinUrl: "https://linkedin.com/in/johndoe",
    portfolioUrl: "https://johndoe.dev"
  };

  const profileCompletion = {
    github: true,
    linkedin: true,
    skills: true,
    experience: true,
    portfolio: false,
    certifications: false
  };

  const completionPercentage = Object.values(profileCompletion).filter(Boolean).length / Object.keys(profileCompletion).length * 100;

  const recentProjects = [
    {
      id: 1,
      title: "E-commerce Platform",
      description: "Built a full-stack e-commerce solution with React and Node.js",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      duration: "3 months",
      budget: 15000,
      rating: 5.0,
      review: "John delivered exceptional work. The platform is fast, secure, and user-friendly."
    },
    {
      id: 2,
      title: "SaaS Dashboard",
      description: "Developed an analytics dashboard for a SaaS company",
      technologies: ["React", "TypeScript", "D3.js", "AWS"],
      duration: "2 months",
      budget: 12000,
      rating: 4.9,
      review: "Outstanding attention to detail and communication throughout the project."
    },
    {
      id: 3,
      title: "Mobile App Backend",
      description: "Created RESTful API and real-time features for a mobile application",
      technologies: ["Node.js", "Socket.io", "PostgreSQL", "Redis"],
      duration: "1.5 months",
      budget: 8000,
      rating: 4.8,
      review: "Great work on the backend architecture. Very scalable and well-documented."
    }
  ];

  const reviews = [
    {
      id: 1,
      client: "TechCorp Inc.",
      rating: 5,
      project: "React Performance Optimization",
      comment: "John is an exceptional developer. He not only fixed our performance issues but also taught our team best practices.",
      date: "2024-01-15"
    },
    {
      id: 2,
      client: "StartupXYZ",
      rating: 5,
      project: "Full Stack Web App",
      comment: "Delivered high-quality code on time and within budget. Would definitely hire again.",
      date: "2024-01-08"
    },
    {
      id: 3,
      client: "DataFlow Ltd",
      rating: 4,
      project: "API Development",
      comment: "Very professional and knowledgeable. The API is robust and well-documented.",
      date: "2023-12-20"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link to="/expert-dashboard" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-4">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
        </div>

        {/* Profile Header */}
        <GlassCard className="mb-8 p-8">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-shrink-0">
              <Avatar className="w-32 h-32">
                <AvatarImage src={expert.avatar} alt={expert.name} />
                <AvatarFallback className="text-2xl">{expert.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
            </div>

            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold mb-2">{expert.name}</h1>
                  <p className="text-xl text-foreground/70 mb-2">{expert.title}</p>
                  <div className="flex items-center gap-4 text-sm text-foreground/60 mb-4">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {expert.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      Member since {new Date(expert.memberSince).getFullYear()}
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Message
                  </Button>
                  <Button>Hire Expert</Button>
                </div>
              </div>

              <div className="grid md:grid-cols-4 gap-6 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-600 mb-1">
                    {expert.rating} ★
                  </div>
                  <div className="text-sm text-foreground/60">
                    {expert.totalReviews} reviews
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600 mb-1">
                    {expert.completedProjects}
                  </div>
                  <div className="text-sm text-foreground/60">Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-1">
                    ${expert.hourlyRate}/hr
                  </div>
                  <div className="text-sm text-foreground/60">Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600 mb-1">
                    {expert.responseTime}
                  </div>
                  <div className="text-sm text-foreground/60">Response</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {expert.skills.slice(0, 8).map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
                {expert.skills.length > 8 && (
                  <Badge variant="outline">
                    +{expert.skills.length - 8} more
                  </Badge>
                )}
              </div>

              <div className="flex gap-4">
                {expert.githubUrl && (
                  <a href={expert.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-foreground/60 hover:text-foreground">
                    <Github className="w-4 h-4" />
                    GitHub
                  </a>
                )}
                {expert.linkedinUrl && (
                  <a href={expert.linkedinUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-foreground/60 hover:text-foreground">
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </a>
                )}
                {expert.portfolioUrl && (
                  <a href={expert.portfolioUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-foreground/60 hover:text-foreground">
                    <ExternalLink className="w-4 h-4" />
                    Portfolio
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Profile Completion */}
          <div className="mt-8 pt-8 border-t">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Profile Completion</h3>
              <span className="text-sm text-foreground/60">{Math.round(completionPercentage)}% complete</span>
            </div>
            <Progress value={completionPercentage} className="h-2 mb-4" />
            <div className="grid md:grid-cols-3 gap-4">
              {Object.entries(profileCompletion).map(([key, completed]) => (
                <div key={key} className="flex items-center gap-2">
                  {completed ? (
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border-2 border-gray-300" />
                  )}
                  <span className="text-sm capitalize">{key.replace('_', ' ')}</span>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>

        {/* Tabs */}
        <div className="flex gap-1 mb-6">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'portfolio', label: 'Portfolio' },
            { id: 'reviews', label: 'Reviews' }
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
          <div className="grid md:grid-cols-2 gap-6">
            {/* About */}
            <Card>
              <CardHeader>
                <CardTitle>About</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground/80 mb-4">{expert.bio}</p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-foreground/60">Languages:</span>
                    <span>{expert.languages.join(', ')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-foreground/60">Availability:</span>
                    <Badge variant="secondary">{expert.availability}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-foreground/60">Total Earnings:</span>
                    <span className="font-semibold">${expert.totalEarnings.toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Skills */}
            <Card>
              <CardHeader>
                <CardTitle>Skills & Expertise</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {expert.skills.map((skill) => (
                    <Badge key={skill} variant="outline">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'portfolio' && (
          <div className="space-y-6">
            {recentProjects.map((project) => (
              <Card key={project.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{project.title}</CardTitle>
                      <CardDescription>{project.description}</CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 mb-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${i < Math.floor(project.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                          />
                        ))}
                        <span className="text-sm ml-1">{project.rating}</span>
                      </div>
                      <div className="text-sm text-foreground/60">
                        ${project.budget.toLocaleString()} • {project.duration}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <blockquote className="border-l-4 border-primary pl-4 italic text-foreground/80">
                    "{project.review}"
                  </blockquote>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold">Client Reviews</h3>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-400 fill-current" />
                <span className="text-lg font-semibold">{expert.rating}</span>
                <span className="text-foreground/60">({expert.totalReviews} reviews)</span>
              </div>
            </div>

            {reviews.map((review) => (
              <Card key={review.id}>
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="font-semibold">{review.client}</div>
                      <div className="text-sm text-foreground/60">{review.project}</div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 mb-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                          />
                        ))}
                      </div>
                      <div className="text-sm text-foreground/60">{review.date}</div>
                    </div>
                  </div>
                  <p className="text-foreground/80">{review.comment}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ExpertProfile;
