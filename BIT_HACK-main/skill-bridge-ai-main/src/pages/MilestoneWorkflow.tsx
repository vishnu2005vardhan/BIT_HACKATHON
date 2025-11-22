import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Navbar } from "@/components/Navbar";
import { GlassCard } from "@/components/GlassCard";
import {
  CheckCircle,
  Clock,
  AlertCircle,
  MessageSquare,
  FileText,
  DollarSign,
  Calendar,
  User,
  ArrowLeft,
  Upload,
  Star
} from "lucide-react";

const MilestoneWorkflow = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'milestones' | 'messages'>('overview');

  // Mock data
  const project = {
    id: 1,
    title: "React Performance Optimization",
    description: "Need help optimizing a React app with slow rendering times",
    client: "TechCorp Inc.",
    expert: "John Doe",
    budget: 600,
    deadline: "2024-02-18",
    status: "in_progress",
    progress: 60
  };

  const milestones = [
    {
      id: 1,
      title: "Performance Analysis & Profiling",
      description: "Analyze current performance bottlenecks and create profiling reports",
      amount: 200,
      status: "completed",
      dueDate: "2024-01-15",
      completedDate: "2024-01-14",
      deliverables: ["Performance Report.pdf", "Profiling Data.xlsx"]
    },
    {
      id: 2,
      title: "Code Optimization",
      description: "Implement performance optimizations in React components",
      amount: 250,
      status: "in_progress",
      dueDate: "2024-01-25",
      deliverables: []
    },
    {
      id: 3,
      title: "Testing & Documentation",
      description: "Write tests and document the optimizations made",
      amount: 150,
      status: "pending",
      dueDate: "2024-02-01",
      deliverables: []
    }
  ];

  const messages = [
    {
      id: 1,
      sender: "John Doe",
      message: "I've completed the performance analysis. The main bottlenecks are in the list rendering and state updates.",
      timestamp: "2024-01-14 10:30 AM",
      type: "milestone_update"
    },
    {
      id: 2,
      sender: "TechCorp Inc.",
      message: "Great work! Please proceed with the optimizations. Let me know if you need any clarification.",
      timestamp: "2024-01-14 11:15 AM",
      type: "client_response"
    },
    {
      id: 3,
      sender: "John Doe",
      message: "Working on the code optimizations now. Should have the first draft ready by tomorrow.",
      timestamp: "2024-01-15 2:45 PM",
      type: "progress_update"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800";
      case "in_progress": return "bg-blue-100 text-blue-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed": return <CheckCircle className="w-4 h-4" />;
      case "in_progress": return <Clock className="w-4 h-4" />;
      case "pending": return <AlertCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold mb-2">{project.title}</h1>
              <p className="text-foreground/70 mb-4">{project.description}</p>
              <div className="flex items-center gap-4 text-sm text-foreground/60">
                <div className="flex items-center gap-1">
                  <User className="w-4 h-4" />
                  Client: {project.client}
                </div>
                <div className="flex items-center gap-1">
                  <User className="w-4 h-4" />
                  Expert: {project.expert}
                </div>
                <div className="flex items-center gap-1">
                  <DollarSign className="w-4 h-4" />
                  Budget: ${project.budget}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Deadline: {project.deadline}
                </div>
              </div>
            </div>
            <Badge className={getStatusColor(project.status)}>
              {project.status.replace('_', ' ')}
            </Badge>
          </div>
        </div>

        {/* Progress Overview */}
        <GlassCard className="mb-8 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Project Progress</h2>
            <span className="text-2xl font-bold">{project.progress}%</span>
          </div>
          <Progress value={project.progress} className="h-3 mb-4" />
          <div className="grid md:grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-green-600">
                {milestones.filter(m => m.status === 'completed').length}
              </div>
              <div className="text-sm text-foreground/60">Completed</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">
                {milestones.filter(m => m.status === 'in_progress').length}
              </div>
              <div className="text-sm text-foreground/60">In Progress</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-yellow-600">
                {milestones.filter(m => m.status === 'pending').length}
              </div>
              <div className="text-sm text-foreground/60">Pending</div>
            </div>
          </div>
        </GlassCard>

        {/* Tabs */}
        <div className="flex gap-1 mb-6">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'milestones', label: 'Milestones' },
            { id: 'messages', label: 'Messages' }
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
            {/* Current Milestone */}
            <Card>
              <CardHeader>
                <CardTitle>Current Milestone</CardTitle>
              </CardHeader>
              <CardContent>
                {milestones.find(m => m.status === 'in_progress') ? (
                  <div>
                    <h3 className="font-semibold mb-2">
                      {milestones.find(m => m.status === 'in_progress')?.title}
                    </h3>
                    <p className="text-foreground/70 mb-4">
                      {milestones.find(m => m.status === 'in_progress')?.description}
                    </p>
                    <div className="flex items-center gap-4 text-sm">
                      <span>Due: {milestones.find(m => m.status === 'in_progress')?.dueDate}</span>
                      <span>${milestones.find(m => m.status === 'in_progress')?.amount}</span>
                    </div>
                  </div>
                ) : (
                  <p className="text-foreground/70">No active milestone</p>
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Files
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="w-4 h-4 mr-2" />
                  Request Changes
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'milestones' && (
          <div className="space-y-6">
            {milestones.map((milestone) => (
              <Card key={milestone.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex items-start gap-3">
                      {getStatusIcon(milestone.status)}
                      <div>
                        <CardTitle className="text-lg">{milestone.title}</CardTitle>
                        <CardDescription>{milestone.description}</CardDescription>
                      </div>
                    </div>
                    <Badge className={getStatusColor(milestone.status)}>
                      {milestone.status.replace('_', ' ')}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <div className="text-sm text-foreground/60">Amount</div>
                      <div className="font-semibold">${milestone.amount}</div>
                    </div>
                    <div>
                      <div className="text-sm text-foreground/60">Due Date</div>
                      <div className="font-semibold">{milestone.dueDate}</div>
                    </div>
                    {milestone.completedDate && (
                      <div>
                        <div className="text-sm text-foreground/60">Completed</div>
                        <div className="font-semibold">{milestone.completedDate}</div>
                      </div>
                    )}
                  </div>

                  {milestone.deliverables.length > 0 && (
                    <div className="mb-4">
                      <div className="text-sm text-foreground/60 mb-2">Deliverables</div>
                      <div className="flex flex-wrap gap-2">
                        {milestone.deliverables.map((file, index) => (
                          <Badge key={index} variant="outline" className="cursor-pointer">
                            <FileText className="w-3 h-3 mr-1" />
                            {file}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {milestone.status === 'completed' && (
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-yellow-600" />
                      <span className="text-sm">Approved and paid</span>
                    </div>
                  )}

                  {milestone.status === 'in_progress' && (
                    <div className="flex gap-2">
                      <Button size="sm">Mark Complete</Button>
                      <Button variant="outline" size="sm">Request Extension</Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {activeTab === 'messages' && (
          <div className="space-y-4">
            {/* Message Input */}
            <Card>
              <CardContent className="pt-6">
                <Textarea
                  placeholder="Type your message..."
                  className="mb-4"
                  rows={3}
                />
                <div className="flex justify-between items-center">
                  <Button variant="outline" size="sm">
                    <Upload className="w-4 h-4 mr-2" />
                    Attach Files
                  </Button>
                  <Button>Send Message</Button>
                </div>
              </CardContent>
            </Card>

            {/* Messages */}
            {messages.map((message) => (
              <Card key={message.id}>
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-semibold">{message.sender}</div>
                        <div className="text-sm text-foreground/60">{message.timestamp}</div>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {message.type.replace('_', ' ')}
                    </Badge>
                  </div>
                  <p className="text-foreground/80">{message.message}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MilestoneWorkflow;
