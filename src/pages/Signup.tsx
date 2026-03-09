import { Link } from "react-router-dom";
import { Zap } from "lucide-react";

const Signup = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-fade-in">
        <div className="flex items-center justify-center gap-2.5 mb-8">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <Zap className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-2xl font-bold text-foreground">AI Lead Engine</span>
        </div>

        <div className="card-premium p-8">
          <h1 className="text-2xl font-bold text-foreground text-center">Create your account</h1>
          <p className="text-muted-foreground text-center mt-1">Start discovering leads today</p>

          <div className="mt-6 space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Full Name</label>
              <input type="text" placeholder="John Doe" className="input-field" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Email</label>
              <input type="email" placeholder="you@example.com" className="input-field" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Password</label>
              <input type="password" placeholder="••••••••" className="input-field" />
            </div>
            <Link to="/" className="btn-primary w-full block text-center">Create Account</Link>
          </div>

          <p className="text-sm text-muted-foreground text-center mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-primary font-medium hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
