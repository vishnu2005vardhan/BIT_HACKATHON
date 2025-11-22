import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/Navbar";
import { GlassCard } from "@/components/GlassCard";
import { useToast } from "@/hooks/use-toast";
import {
  Send,
  Paperclip,
  ArrowLeft,
  Shield,
  CheckCircle,
  Clock,
  AlertCircle,
  User,
  MessageSquare
} from "lucide-react";

interface Message {
  id: number;
  sender: "user" | "expert";
  content: string;
  timestamp: Date;
  type: "text" | "file";
  fileName?: string;
  fileSize?: string;
}

const Chat = () => {
  const { toast } = useToast();
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: "expert",
      content: "Hi! I've reviewed your React performance issue. I've identified several optimization opportunities. Let me start with the performance analysis.",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      type: "text"
    },
    {
      id: 2,
      sender: "user",
      content: "Thanks! That sounds good. How long do you think the analysis will take?",
      timestamp: new Date(Date.now() - 1.5 * 60 * 60 * 1000), // 1.5 hours ago
      type: "text"
    },
    {
      id: 3,
      sender: "expert",
      content: "The analysis should be complete within 24 hours. I'll send you the detailed report with findings and recommendations.",
      timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
      type: "text"
    },
    {
      id: 4,
      sender: "expert",
      content: "Here's the performance analysis report I promised.",
      timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
      type: "file",
      fileName: "performance-analysis.pdf",
      fileSize: "2.4 MB"
    },
    {
      id: 5,
      sender: "user",
      content: "Great! I'll review this and get back to you. Thanks for the quick turnaround.",
      timestamp: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
      type: "text"
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!message.trim()) return;

    const newMessage: Message = {
      id: messages.length + 1,
      sender: "user", // In real app, this would be dynamic
      content: message,
      timestamp: new Date(),
      type: "text"
    };

    setMessages([...messages, newMessage]);
    setMessage("");

    // Simulate expert response (for demo)
    setTimeout(() => {
      const expertResponse: Message = {
        id: messages.length + 2,
        sender: "expert",
        content: "Thanks for your message. I'll get back to you shortly with more details.",
        timestamp: new Date(),
        type: "text"
      };
      setMessages(prev => [...prev, expertResponse]);
    }, 2000);
  };

  const handleFileUpload = () => {
    toast({
      title: "File Upload",
      description: "File upload functionality would be implemented here.",
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (date: Date) => {
    const today = new Date();
    const messageDate = new Date(date);

    if (messageDate.toDateString() === today.toDateString()) {
      return "Today";
    } else if (messageDate.toDateString() === new Date(today.getTime() - 24 * 60 * 60 * 1000).toDateString()) {
      return "Yesterday";
    } else {
      return messageDate.toLocaleDateString();
    }
  };

  // Mock problem details
  const problemDetails = {
    title: "React Performance Optimization",
    expert: "John Doe",
    expertRating: 4.8,
    status: "in_progress",
    currentMilestone: "Performance Analysis & Profiling",
    milestonesCompleted: 1,
    totalMilestones: 3
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link to="/user-dashboard" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-4">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold mb-2">Chat</h1>
          <p className="text-foreground/70">Communicate securely with your expert</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Chat Area */}
          <div className="lg:col-span-3">
            <Card className="h-[600px] flex flex-col">
              <CardHeader className="border-b">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <MessageSquare className="w-5 h-5" />
                      Chat with {problemDetails.expert}
                    </CardTitle>
                    <p className="text-sm text-foreground/60 mt-1">
                      {problemDetails.title}
                    </p>
                  </div>
                  <Badge variant="secondary" className="flex items-center gap-1">
                    <Shield className="w-3 h-3" />
                    Monitored
                  </Badge>
                </div>
                <div className="mt-2 p-2 bg-blue-50 rounded-lg">
                  <p className="text-xs text-blue-800">
                    <Shield className="w-3 h-3 inline mr-1" />
                    This chat is monitored for dispute resolution & milestone verification.
                  </p>
                </div>
              </CardHeader>

              <CardContent className="flex-1 flex flex-col p-0">
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((msg, index) => {
                    const showDateSeparator = index === 0 ||
                      formatDate(msg.timestamp) !== formatDate(messages[index - 1].timestamp);

                    return (
                      <div key={msg.id}>
                        {showDateSeparator && (
                          <div className="text-center my-4">
                            <span className="text-xs text-foreground/60 bg-muted px-2 py-1 rounded">
                              {formatDate(msg.timestamp)}
                            </span>
                          </div>
                        )}

                        <div className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                          <div className={`max-w-[70%] ${msg.sender === "user" ? "order-2" : "order-1"}`}>
                            <div className={`p-3 rounded-lg ${
                              msg.sender === "user"
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted"
                            }`}>
                              {msg.type === "file" ? (
                                <div className="flex items-center gap-2">
                                  <Paperclip className="w-4 h-4" />
                                  <div>
                                    <p className="font-medium">{msg.fileName}</p>
                                    <p className="text-xs opacity-80">{msg.fileSize}</p>
                                  </div>
                                </div>
                              ) : (
                                <p className="text-sm">{msg.content}</p>
                              )}
                            </div>
                            <p className={`text-xs mt-1 ${
                              msg.sender === "user" ? "text-right" : "text-left"
                            } text-foreground/60`}>
                              {formatTime(msg.timestamp)}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>

                {/* Message Input */}
                <div className="border-t p-4">
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleFileUpload}
                    >
                      <Paperclip className="w-4 h-4" />
                    </Button>
                    <Input
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Type your message..."
                      onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                      className="flex-1"
                    />
                    <Button
                      onClick={handleSendMessage}
                      disabled={!message.trim()}
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Problem Summary */}
            <GlassCard className="p-4">
              <h3 className="font-semibold mb-3">Problem Summary</h3>
              <div className="space-y-2 text-sm">
                <p><strong>Title:</strong> {problemDetails.title}</p>
                <p><strong>Expert:</strong> {problemDetails.expert}</p>
                <p><strong>Rating:</strong> {problemDetails.expertRating} ★</p>
                <p><strong>Status:</strong>
                  <Badge variant="secondary" className="ml-2">
                    {problemDetails.status.replace("_", " ")}
                  </Badge>
                </p>
              </div>
            </GlassCard>

            {/* Milestone Status */}
            <GlassCard className="p-4">
              <h3 className="font-semibold mb-3">Milestone Status</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Completed:</span>
                  <span>{problemDetails.milestonesCompleted}/{problemDetails.totalMilestones}</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full"
                    style={{ width: `${(problemDetails.milestonesCompleted / problemDetails.totalMilestones) * 100}%` }}
                  ></div>
                </div>
                <p className="text-xs text-foreground/60 mt-2">
                  Current: {problemDetails.currentMilestone}
                </p>
              </div>
            </GlassCard>

            {/* Quick Actions */}
            <GlassCard className="p-4">
              <h3 className="font-semibold mb-3">Quick Actions</h3>
              <div className="space-y-2">
                <Link to="/milestone-workflow">
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Review Milestones
                  </Button>
                </Link>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <AlertCircle className="w-4 h-4 mr-2" />
                  Report Issue
                </Button>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
