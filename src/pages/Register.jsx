import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import SocialButtons from "../components/SocialButtons";

function Register() {
  const navigate = useNavigate();

  // Form values
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Show or hide the passwords
  const [showPassword, setShowPassword] = useState(false);

  // Error message shown under the form
  const [error, setError] = useState("");

  // Runs when the user clicks "Create account"
  async function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading

    // 1. Check that all fields are filled
    if (name === "" || email === "" || password === "" || confirmPassword === "") {
      setError("Please fill in all fields.");
      return;
    }

    // 2. Check that the email looks like an email
    if (!email.includes("@") || !email.includes(".")) {
      setError("Please enter a valid email address.");
      return;
    }

    // 3. Check that the password is long enough
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    // 4. Check that both passwords are the same
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // 5. Send the details to the backend, which saves them in the database
    setError("");

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      // 6. If the backend says no (for example: email already used), show its message
      if (!response.ok) {
        setError(data.message);
        return;
      }

      // 7. Account created and logged in! The backend saved the token in a cookie.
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
      <h1 className="text-3xl font-semibold text-center text-darkblue">Join DevCollab</h1>
      <p className="mt-2 mb-8 text-sm text-center text-slate-500">
        Create your account to get started.
      </p>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full name */}
        <input
          type="text"
          placeholder="Full name"
          aria-label="Full name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className={inputStyle}
        />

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
            placeholder="Password (at least 6 characters)"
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

        {/* Confirm password */}
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Confirm password"
          aria-label="Confirm password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          className={inputStyle}
        />

        {/* Error message (only shows when there is an error) */}
        {error && (
          <p className="p-2.5 text-sm text-red-600 bg-red-50 rounded-xl">{error}</p>
        )}

        {/* Create account button */}
        <button
          type="submit"
          className="w-full py-3 font-medium text-sapling bg-darkblue hover:opacity-90 rounded-xl shadow-lg cursor-pointer"
        >
          Create account
        </button>
      </form>

      <SocialButtons />

      {/* Link back to the login page */}
      <p className="mt-8 text-center text-sm text-slate-500">
        Already have an account?{" "}
        <Link to="/" className="font-semibold text-darkblue">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Register;
