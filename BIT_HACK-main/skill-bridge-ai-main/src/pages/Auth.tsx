import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GlassCard } from "@/components/GlassCard";
import { Sparkles, Mail, Lock, User, Github, Chrome, Users, UserCheck } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Auth = () => {
  const [isExpert, setIsExpert] = useState(false);
  const [signinRole, setSigninRole] = useState(false); // false for user, true for expert
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }}></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <Link to="/" className="flex items-center justify-center gap-2 mb-8 group">
          <div className="p-2 rounded-lg bg-gradient-primary glow-primary">
            <Sparkles className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="text-2xl font-bold gradient-text">SkillBridge AI</span>
        </Link>

        <GlassCard hover={false}>
          <Tabs defaultValue="signin" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="signin">Sign In</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>

            {/* Sign In Tab */}
            <TabsContent value="signin" className="space-y-6">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold mb-2">Welcome Back</h2>
                <p className="text-foreground/70">Sign in to continue solving problems</p>
              </div>

              {/* Social Login */}
              <div className="space-y-3">
                <Button variant="glass" className="w-full justify-start gap-3" size="lg">
                  <Chrome className="w-5 h-5" />
                  Continue with Google
                </Button>
                <Button variant="glass" className="w-full justify-start gap-3" size="lg">
                  <Github className="w-5 h-5" />
                  Continue with GitHub
                </Button>
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-foreground/60">Or continue with email</span>
                </div>
              </div>

              {/* Role Toggle for Sign In */}
              <div className="flex gap-4 p-2 glass rounded-lg mb-4">
                <button
                  type="button"
                  onClick={() => setSigninRole(false)}
                  className={`flex-1 py-3 rounded-lg font-medium transition-all gap-2 ${
                    !signinRole
                      ? 'bg-primary text-primary-foreground glow-primary'
                      : 'text-foreground/70 hover:text-foreground'
                  }`}
                >
                  <Users className="w-4 h-4" />
                  User
                </button>
                <button
                  type="button"
                  onClick={() => setSigninRole(true)}
                  className={`flex-1 py-3 rounded-lg font-medium transition-all gap-2 ${
                    signinRole
                      ? 'bg-secondary text-secondary-foreground glow-secondary'
                      : 'text-foreground/70 hover:text-foreground'
                  }`}
                >
                  <UserCheck className="w-4 h-4" />
                  Expert
                </button>
              </div>

              {/* Email/Password Form */}
              <form className="space-y-4" onSubmit={(e) => {
                e.preventDefault();
                // Mock sign in - navigate to appropriate dashboard
                if (signinRole) {
                  navigate('/expert-dashboard');
                } else {
                  navigate('/user-dashboard');
                }
              }}>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-5 h-5 text-foreground/50" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      className="pl-10 glass border-border/50"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 w-5 h-5 text-foreground/50" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      className="pl-10 glass border-border/50"
                      required
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-sm cursor-pointer">
                    <input type="checkbox" className="rounded border-border" />
                    <span>Remember me</span>
                  </label>
                  <a href="#" className="text-sm text-primary hover:underline">
                    Forgot password?
                  </a>
                </div>

                <Button variant="hero" size="lg" className="w-full" type="submit">
                  Sign In
                </Button>
              </form>

              <div className="text-center text-sm text-foreground/60">
                Don't have an account?{" "}
                <button
                  onClick={() => {
                    const tabs = document.querySelector('[role="tablist"]');
                    const signupTab = tabs?.querySelector('[value="signup"]') as HTMLElement;
                    signupTab?.click();
                  }}
                  className="text-primary hover:underline font-semibold"
                >
                  Sign up
                </button>
              </div>
            </TabsContent>

            {/* Sign Up Tab */}
            <TabsContent value="signup" className="space-y-6">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold mb-2">Create Account</h2>
                <p className="text-foreground/70">Join thousands of developers today</p>
              </div>

              {/* Role Toggle */}
              <div className="flex gap-4 p-2 glass rounded-lg">
                <button
                  type="button"
                  onClick={() => setIsExpert(false)}
                  className={`flex-1 py-3 rounded-lg font-medium transition-all gap-2 ${
                    !isExpert
                      ? 'bg-primary text-primary-foreground glow-primary'
                      : 'text-foreground/70 hover:text-foreground'
                  }`}
                >
                  <Users className="w-4 h-4" />
                  User (Problem Poster)
                </button>
                <button
                  type="button"
                  onClick={() => setIsExpert(true)}
                  className={`flex-1 py-3 rounded-lg font-medium transition-all gap-2 ${
                    isExpert
                      ? 'bg-secondary text-secondary-foreground glow-secondary'
                      : 'text-foreground/70 hover:text-foreground'
                  }`}
                >
                  <UserCheck className="w-4 h-4" />
                  Expert
                </button>
              </div>

              {/* Social Login */}
              <div className="space-y-3">
                <Button variant="glass" className="w-full justify-start gap-3" size="lg">
                  <Chrome className="w-5 h-5" />
                  Continue with Google
                </Button>
                <Button variant="glass" className="w-full justify-start gap-3" size="lg">
                  <Github className="w-5 h-5" />
                  Continue with GitHub
                </Button>
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-foreground/60">Or register with email</span>
                </div>
              </div>

              {/* Registration Form */}
              <form className="space-y-4" onSubmit={(e) => {
                e.preventDefault();
                // Mock sign up - navigate to appropriate dashboard
                if (isExpert) {
                  navigate('/expert-dashboard');
                } else {
                  navigate('/user-dashboard');
                }
              }}>
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-5 h-5 text-foreground/50" />
                    <Input
                      id="name"
                      type="text"
                      placeholder="John Doe"
                      className="pl-10 glass border-border/50"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signup-email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-5 h-5 text-foreground/50" />
                    <Input
                      id="signup-email"
                      type="email"
                      placeholder="you@example.com"
                      className="pl-10 glass border-border/50"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signup-password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 w-5 h-5 text-foreground/50" />
                    <Input
                      id="signup-password"
                      type="password"
                      placeholder="••••••••"
                      className="pl-10 glass border-border/50"
                      required
                    />
                  </div>
                </div>

                <div className="text-xs text-foreground/60">
                  By signing up, you agree to our{" "}
                  <a href="#" className="text-primary hover:underline">Terms of Service</a>
                  {" "}and{" "}
                  <a href="#" className="text-primary hover:underline">Privacy Policy</a>
                </div>

                <Button
                  variant={isExpert ? "secondary" : "hero"}
                  size="lg"
                  className="w-full"
                  type="submit"
                >
                  {isExpert ? "Become an Expert" : "Create User Account"}
                </Button>
              </form>

              <div className="text-center text-sm text-foreground/60">
                Already have an account?{" "}
                <a href="#" className="text-primary hover:underline font-semibold">
                  Sign in
                </a>
              </div>
            </TabsContent>
          </Tabs>
        </GlassCard>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <Link to="/" className="text-sm text-foreground/60 hover:text-primary transition-colors">
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Auth;
