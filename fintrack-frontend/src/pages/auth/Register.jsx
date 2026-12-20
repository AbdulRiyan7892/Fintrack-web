import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, User } from "lucide-react";
import toast from "react-hot-toast";
import { registerUser } from "../../api/authApi";
import { useAuth } from "../../context/AuthContext";

import AuthLayout from "../../components/auth/AuthLayout";
import Card from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Please enter your full name.");
      return;
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    try {
      const response = await registerUser({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
      });

      if (response.data?.token) {
        login(response.data.token);
        toast.success("Account created successfully!");
        navigate("/dashboard", { replace: true });
      } else {
        toast.success("Registration successful. Please sign in.");
        navigate("/login", { replace: true });
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Registration failed. Please try again."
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
            Create your account
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Start tracking your expenses and budgets cleanly.
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          <Input
            id="register-name"
            label="Full name"
            icon={<User size={16} />}
            type="text"
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            required
          />

          <Input
            id="register-email"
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
            id="register-password"
            label="Password"
            icon={<Lock size={16} />}
            type={showPassword ? "text" : "password"}
            placeholder="Minimum 6 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            showPassword={showPassword}
            togglePassword={() => setShowPassword((prev) => !prev)}
            autoComplete="new-password"
            required
          />

          <Button type="submit" loading={loading} className="mt-2 w-full" size="lg">
            {loading ? "Creating account..." : "Create account"}
          </Button>
        </form>

        <div className="mt-6 border-t border-[var(--border)] pt-5 text-center text-sm text-[var(--text-secondary)]">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-medium text-[var(--accent)] hover:underline"
          >
            Sign in
          </Link>
        </div>
      </Card>
    </AuthLayout>
  );
}

export default Register;
