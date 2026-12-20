import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock } from "lucide-react";
import toast from "react-hot-toast";
import { loginUser } from "../../api/authApi";
import { useAuth } from "../../context/AuthContext";

import AuthLayout from "../../components/auth/AuthLayout";
import Card from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      toast.error("Please enter your email and password.");
      return;
    }

    setLoading(true);
    try {
      const response = await loginUser({
        email: email.trim().toLowerCase(),
        password,
      });

      login(response.data.token);
      toast.success(response.data.message || "Welcome back!");
      navigate("/dashboard", { replace: true });
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Invalid email or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <Card className="p-7 sm:p-8">
        <div className="mb-6">
          <h2 className="text-xl font-semibold tracking-tight text-[var(--text)]">
            Sign in to FinTrack
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Enter your credentials to access your dashboard.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <Input
            id="login-email"
            label="Email address"
            icon={<Mail size={16} />}
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />

          <Input
            id="login-password"
            label="Password"
            icon={<Lock size={16} />}
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            showPassword={showPassword}
            togglePassword={() => setShowPassword((prev) => !prev)}
            autoComplete="current-password"
            required
          />

          <Button type="submit" loading={loading} className="mt-2 w-full" size="lg">
            {loading ? "Signing in..." : "Sign in"}
          </Button>
        </form>

        <div className="mt-6 border-t border-[var(--border)] pt-5 text-center text-sm text-[var(--text-secondary)]">
          Don&apos;t have an account?{" "}
          <Link
            to="/register"
            className="font-medium text-[var(--accent)] hover:underline"
          >
            Create account
          </Link>
        </div>
      </Card>
    </AuthLayout>
  );
}

export default Login;
