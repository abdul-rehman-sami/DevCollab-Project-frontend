import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import SocialButtons from "../components/SocialButtons";

function Login() {
  const navigate = useNavigate();

  // Form values
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Show or hide the password
  const [showPassword, setShowPassword] = useState(false);

  // Error message shown under the form
  const [error, setError] = useState("");

  // Runs when the user clicks "Sign in"
  async function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading

    // 1. Check that both fields are filled
    if (email === "" || password === "") {
      setError("Please enter your email and password.");
      return;
    }

    // 2. Check that the email looks like an email
    if (!email.includes("@") || !email.includes(".")) {
      setError("Please enter a valid email address.");
      return;
    }

    // 3. Send email and password to the backend
    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      // 4. If the backend says no, show its message
      if (!response.ok) {
        setError(data.message);
        return;
      }

      // 5. Logged in! The backend saved the token in a cookie.
      navigate("/home");
    } catch {
      setError("Can't reach the server. Is the backend running?");
    }
  }

  // Same style for every input box
  const inputStyle =
    "w-full px-4 py-3 text-sm text-darkblue bg-white rounded-xl shadow-sm outline-none focus:ring-2 focus:ring-darkblue/30";

  return (
    <AuthLayout>
      {/* Heading */}
      <h1 className="text-3xl font-semibold text-center text-darkblue">Hello Again!</h1>
      <p className="mt-2 mb-8 text-sm text-center text-slate-500">
        Welcome back! Please sign in to continue.
      </p>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          aria-label="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className={inputStyle}
        />

        {/* Password, with a show/hide button inside */}
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            aria-label="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className={inputStyle + " pr-11"}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 cursor-pointer"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {/* Forgot password link */}
        <div className="text-right">
          <a href="#" className="text-xs text-slate-500 hover:text-darkblue">
            Forgot password?
          </a>
        </div>

        {/* Error message (only shows when there is an error) */}
        {error && (
          <p className="p-2.5 text-sm text-red-600 bg-red-50 rounded-xl">{error}</p>
        )}

        {/* Sign in button */}
        <button
          type="submit"
          className="w-full py-3 font-medium text-sapling bg-darkblue hover:opacity-90 rounded-xl shadow-lg cursor-pointer"
        >
          Sign in
        </button>
      </form>

      <SocialButtons />

      {/* Link to the register page */}
      <p className="mt-8 text-center text-sm text-slate-500">
        Don't have an account?{" "}
        <Link to="/register" className="font-semibold text-darkblue">
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Login;
