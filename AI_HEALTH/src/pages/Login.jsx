import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  // Submit credentials to the backend and enter the protected app on success.
  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <h1 className="mb-2 text-center text-3xl font-bold text-indigo-600">ApexHealth AI</h1>
        <p className="mb-6 text-center text-gray-500">Login to your account</p>
        <form onSubmit={handleSubmit}>
          <label className="mb-2 block font-semibold">Email</label>
          <input type="email" required placeholder="Enter your email"
            className="mb-4 w-full rounded-lg border p-3" value={email}
            onChange={(e) => setEmail(e.target.value)} />
          <label className="mb-2 block font-semibold">Password</label>
          <input type="password" required placeholder="Enter your password"
            className="mb-4 w-full rounded-lg border p-3" value={password}
            onChange={(e) => setPassword(e.target.value)} />
          {error && <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</p>}
          <button type="submit" disabled={loading}
            className="w-full rounded-lg bg-indigo-600 p-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">
            {loading ? "Logging in..." : "Login"}
          </button>
          <p className="mt-6 text-center text-sm text-gray-600">
            Don't have an account?
            <Link to="/signup" className="ml-2 font-bold text-indigo-600 hover:underline">Sign Up</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
