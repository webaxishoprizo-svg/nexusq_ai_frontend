import { Link } from "react-router-dom";
import { Zap } from "lucide-react";

const Login = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-fade-in">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2.5 mb-8">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <Zap className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-2xl font-bold text-foreground">AI Lead Engine</span>
        </div>

        <div className="card-premium p-8">
          <h1 className="text-2xl font-bold text-foreground text-center">Welcome back</h1>
          <p className="text-muted-foreground text-center mt-1">Sign in to your account</p>

          <div className="mt-6 space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Email</label>
              <input type="email" placeholder="you@example.com" className="input-field" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Password</label>
              <input type="password" placeholder="••••••••" className="input-field" />
            </div>
            <Link to="/" className="btn-primary w-full block text-center">Sign In</Link>
          </div>

          <p className="text-sm text-muted-foreground text-center mt-6">
            Don't have an account?{" "}
            <Link to="/signup" className="text-primary font-medium hover:underline">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
