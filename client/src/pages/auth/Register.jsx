import { Loader } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { register } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setIsLoading(true);
    try {
      await register(formData.name, formData.email, formData.password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setIsLoading(false);
    }
  };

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
    // FIX: min-h-screen + py-12 ensures it never touches the top
    <div className="flex items-center justify-center w-full min-h-screen px-4 py-12">
      <div
        className={`w-full max-w-md space-y-6 p-6 rounded-2xl shadow-xl border transition-colors duration-300 ${cardClass}`}
      >
        <div className="text-center">
          <h2 className={`text-2xl font-bold ${textMain}`}>Create Account</h2>
          <p className={`mt-1 text-sm ${textSub}`}>Join focusVault today.</p>
        </div>

        {error && (
          <div className="bg-red-500/10 text-red-500 p-2.5 rounded-md text-sm text-center border border-red-500/20">
            {error}
          </div>
        )}

        <form className="mt-4 space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-1.5">
            <label className={`text-sm font-medium ${textMain}`}>
              Full Name
            </label>
            <input
              name="name"
              type="text"
              required
              // Compact height
              className={`w-full px-4 py-3 border rounded-lg outline-none text-sm transition-all ${inputClass}`}
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-1.5">
            <label className={`text-sm font-medium ${textMain}`}>Email</label>
            <input
              name="email"
              type="email"
              required
              className={`w-full px-4 py-3 border rounded-lg outline-none text-sm transition-all ${inputClass}`}
              placeholder="name@example.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-1.5">
            <label className={`text-sm font-medium ${textMain}`}>
              Password
            </label>
            <input
              name="password"
              type="password"
              required
              className={`w-full px-4 py-3 border rounded-lg outline-none text-sm transition-all ${inputClass}`}
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-1.5">
            <label className={`text-sm font-medium ${textMain}`}>
              Confirm Password
            </label>
            <input
              name="confirmPassword"
              type="password"
              required
              className={`w-full px-4 py-3 border rounded-lg outline-none text-sm transition-all ${inputClass}`}
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-[#1e3a8a] hover:bg-[#1e40af] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-900 transition-all disabled:opacity-50 mt-2"
          >
            {isLoading ? (
              <Loader className="animate-spin" size={20} />
            ) : (
              "Create Account"
            )}
          </button>
        </form>

        <div className="text-center mt-2">
          <p className={`text-xs ${textSub}`}>
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-medium text-blue-500 hover:text-blue-400 transition-colors"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
