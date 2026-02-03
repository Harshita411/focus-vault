import { Loader } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      await login(formData.email, formData.password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials");
    } finally {
      setIsLoading(false);
    }
  };

  // 🎨 THEME CONFIG
  const isDark = theme === "dark";
  const cardClass = isDark
    ? "bg-[#1e293b] border-gray-700"
    : "bg-white border-gray-100";
  const inputClass = isDark
    ? "bg-[#0f172a] border-gray-600 text-white placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500"
    : "bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:ring-blue-500";
  const textMain = isDark ? "text-white" : "text-gray-900";
  const textSub = isDark ? "text-gray-400" : "text-gray-600";

  return (
    <div className="flex items-center justify-center w-full min-h-[calc(100vh-100px)] px-4">
      {/* 👇 CHANGED: max-w-md (smaller), p-8 (tighter) */}
      <div
        className={`w-full max-w-md space-y-6 p-8 rounded-2xl shadow-xl border transition-colors duration-300 ${cardClass}`}
      >
        <div className="text-center">
          {/* 👇 CHANGED: text-2xl (smaller title) */}
          <h2 className={`text-2xl font-bold ${textMain}`}>Welcome Back</h2>
          <p className={`mt-1 text-sm ${textSub}`}>
            Enter your credentials to access the vault.
          </p>
        </div>

        {error && (
          <div className="bg-red-500/10 text-red-500 p-2.5 rounded-md text-sm text-center border border-red-500/20">
            {error}
          </div>
        )}

        {/* 👇 CHANGED: space-y-5 (tighter gaps) */}
        <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label
                className={`text-xs font-semibold uppercase tracking-wide ${textSub}`}
              >
                Email
              </label>
              <div className="relative">
                <input
                  name="email"
                  type="email"
                  required
                  // 👇 CHANGED: py-2.5 (slimmer input)
                  className={`w-full px-4 py-2.5 border rounded-lg outline-none text-sm transition-all ${inputClass}`}
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                className={`text-xs font-semibold uppercase tracking-wide ${textSub}`}
              >
                Password
              </label>
              <div className="relative">
                <input
                  name="password"
                  type="password"
                  required
                  // 👇 CHANGED: py-2.5 (slimmer input)
                  className={`w-full px-4 py-2.5 border rounded-lg outline-none text-sm transition-all ${inputClass}`}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            // 👇 CHANGED: py-2.5 (slimmer button)
            className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-[#1e3a8a] hover:bg-[#1e40af] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-900 transition-all disabled:opacity-50"
          >
            {isLoading ? (
              <Loader className="animate-spin" size={18} />
            ) : (
              "Access Vault"
            )}
          </button>
        </form>

        <div className="text-center mt-4">
          <p className={`text-xs ${textSub}`}>
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-medium text-blue-500 hover:text-blue-400 transition-colors"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
