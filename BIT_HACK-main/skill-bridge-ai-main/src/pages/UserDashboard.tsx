import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/Navbar";
import { GlassCard } from "@/components/GlassCard";
import { useToast } from "@/hooks/use-toast";
import {
  Plus,
  DollarSign,
  Bell,
  CheckCircle,
  Clock,
  AlertCircle,
  Sparkles,
  MessageSquare,
  TrendingUp
} from "lucide-react";

const UserDashboard = () => {
  const { toast } = useToast();

  // Mock data
  const [walletBalance] = useState(2500);
  const [notifications] = useState([
    { id: 1, message: "Expert X submitted milestone 1", time: "2 hours ago", type: "milestone" },
    { id: 2, message: "Refund processed for Problem #123", time: "1 day ago", type: "refund" },
  ]);

  const [problems] = useState([
    {
      id: 1,
      title: "React State Management Issue",
      status: "in_progress",
      expert: "John Doe",
      budget: 500,
      deadline: "2024-02-15",
      milestones: [
        { id: 1, title: "Fix state management", status: "completed", amount: 200 },
        { id: 2, title: "Add testing", status: "pending", amount: 150 },
        { id: 3, title: "Documentation", status: "pending", amount: 150 },
      ]
    },
    {
      id: 2,
      title: "API Integration Problem",
      status: "proposals",
      proposals: 3,
      budget: 800,
      deadline: "2024-02-20",
    },
    {
      id: 3,
      title: "Database Optimization",
      status: "completed",
      expert: "Jane Smith",
      budget: 600,
      completedDate: "2024-01-30",
    }
  ]);

  const suggestedSkills = ["Cloud", "API", "Testing"];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800";
      case "in_progress": return "bg-blue-100 text-blue-800";
      case "proposals": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed": return <CheckCircle className="w-4 h-4" />;
      case "in_progress": return <Clock className="w-4 h-4" />;
      case "proposals": return <AlertCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">User Dashboard</h1>
          <p className="text-foreground/70">Manage your problems and track progress</p>
        </div>

        {/* AI Suggestions */}
        <GlassCard className="mb-8 p-6">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="w-6 h-6 text-primary animate-glow" />
            <h2 className="text-xl font-semibold">AI Suggestions</h2>
          </div>
          <p className="text-foreground/80 mb-4">
            Suggested skills for your next problem: {suggestedSkills.join(", ")}
          </p>
          <div className="flex flex-wrap gap-2">
            {suggestedSkills.map((skill) => (
              <Badge key={skill} variant="secondary">{skill}</Badge>
            ))}
          </div>
        </GlassCard>

        {/* Quick Actions & Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Link to="/post-problem">
            <GlassCard className="p-6 hover:scale-105 transition-transform cursor-pointer">
              <div className="flex items-center gap-3 mb-4">
                <Plus className="w-8 h-8 text-primary" />
                <h3 className="text-xl font-semibold">Post New Problem</h3>
              </div>
              <p className="text-foreground/70">Get help from verified experts</p>
            </GlassCard>
          </Link>

          <GlassCard className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <DollarSign className="w-8 h-8 text-green-600" />
              <div>
                <h3 className="text-xl font-semibold">${walletBalance}</h3>
                <p className="text-sm text-foreground/60">Wallet Balance</p>
              </div>
            </div>
            <p className="text-foreground/70">Escrow-protected funds</p>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <Bell className="w-8 h-8 text-orange-600" />
              <div>
                <h3 className="text-xl font-semibold">{notifications.length}</h3>
                <p className="text-sm text-foreground/60">Notifications</p>
              </div>
            </div>
            <p className="text-foreground/70">Stay updated on progress</p>
          </GlassCard>
        </div>

        {/* My Problems */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6">My Problems</h2>
          <div className="grid gap-6">
            {problems.map((problem) => (
              <Card key={problem.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        {getStatusIcon(problem.status)}
                        {problem.title}
                      </CardTitle>
                      <CardDescription>
                        Budget: ${problem.budget} | Deadline: {problem.deadline}
                      </CardDescription>
                    </div>
                    <Badge className={getStatusColor(problem.status)}>
                      {problem.status.replace("_", " ").toUpperCase()}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  {problem.status === "in_progress" && problem.expert && (
                    <div className="mb-4">
                      <p className="text-sm text-foreground/70">Expert: {problem.expert}</p>
                      <div className="mt-4">
                        <h4 className="font-semibold mb-2">Milestones</h4>
                        <div className="space-y-2">
                          {problem.milestones?.map((milestone) => (
                            <div key={milestone.id} className="flex justify-between items-center p-3 bg-muted rounded-lg">
                              <div className="flex items-center gap-2">
                                {milestone.status === "completed" ? (
                                  <CheckCircle className="w-4 h-4 text-green-600" />
                                ) : (
                                  <Clock className="w-4 h-4 text-yellow-600" />
                                )}
                                <span>{milestone.title}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-medium">${milestone.amount}</span>
                                <Badge variant={milestone.status === "completed" ? "default" : "secondary"}>
                                  {milestone.status}
                                </Badge>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {problem.status === "proposals" && (
                    <div className="mb-4">
                      <p className="text-sm text-foreground/70">{problem.proposals} proposals received</p>
                      <Button variant="outline" size="sm" className="mt-2">
                        View Proposals
                      </Button>
                    </div>
                  )}

                  {problem.status === "completed" && problem.expert && (
                    <div className="mb-4">
                      <p className="text-sm text-foreground/70">Completed by: {problem.expert}</p>
                      <p className="text-sm text-foreground/70">Completed: {problem.completedDate}</p>
                      <Button variant="outline" size="sm" className="mt-2">
                        View Details
                      </Button>
                    </div>
                  )}

                  <div className="flex gap-2">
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
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Recent Notifications</h2>
          <div className="space-y-4">
            {notifications.map((notification) => (
              <GlassCard key={notification.id} className="p-4">
                <div className="flex justify-between items-start">
                  <div className="flex items-start gap-3">
                    {notification.type === "milestone" ? (
                      <TrendingUp className="w-5 h-5 text-blue-600 mt-0.5" />
                    ) : (
                      <DollarSign className="w-5 h-5 text-green-600 mt-0.5" />
                    )}
                    <div>
                      <p className="font-medium">{notification.message}</p>
                      <p className="text-sm text-foreground/60">{notification.time}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    Mark as Read
                  </Button>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
