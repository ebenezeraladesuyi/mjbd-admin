import { useState, type FormEvent } from "react";
import { toast } from "react-toastify";
import {
  LockKeyhole,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  ShoppingBag,
  CheckCircle2,
} from "lucide-react";
import { login } from "../../utility/api";
import { useNavigate } from "react-router-dom";
import { setCredentials } from "../../global/reduxSlice";
import { useDispatch } from "react-redux";
type AdminRole = "superAdmin" | "admin";

// Available administrator roles
// type AdminRole = "super_admin" | "admin";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // const [role, setRole] = useState<AdminRole | "">("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [role, setRole] = useState<"" | AdminRole>("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    // Validate email and password
    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    // Validate email format
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Validate selected role
    if (!role) {
      setError("Please select your admin role.");
      return;
    }

    setLoading(true);
    setError("");

    
try {
  const data = await login(email, password, role);

  console.log("Login successful:", data);

  // 1. Check whether the admin exists
  const admin = data?.admin;

  if (!admin) {
    throw new Error("Admin account not found.");
  }

  // 2. Normalize roles
  const adminRole = admin.role?.trim().toLowerCase();
  const selectedRole = role?.trim().toLowerCase();

  // 3. Validate admin role
  if (!["superadmin", "admin"].includes(adminRole)) {
    throw new Error("Invalid administrator account.");
  }

  // 4. Check selected role
  if (adminRole !== selectedRole) {
    throw new Error(
      "The selected role does not match your assigned account role."
    );
  }

  // 5. Check authentication token
  if (!data.token) {
    throw new Error("Authentication token was not returned.");
  }

  // 6. Save token
  localStorage.setItem("token", data.token);

  // 7. Save admin credentials in Redux
  dispatch(
    setCredentials({
      admin: data.admin,
      token: data.token,
    })
  );

  console.log("Dispatch data:", {
    admin: data.admin,
    token: "Token saved successfully",
  });

  // 8. Show success message
  toast.success("Sign in successful");

  // 9. Navigate after validation
  navigate("/dashboard");

} catch (error: any) {
  console.error("Login error:", error);

  toast.error(
    error?.response?.data?.message ||
    error?.message ||
    "Login failed"
  );

} finally {
  setLoading(false);
}

  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080817] px-4 py-10 text-white sm:px-6">
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative z-10 grid w-full max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-[#101024] shadow-2xl lg:grid-cols-2">
        {/* Left Side */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-linear-to-br from-[#ED3237] via-[#df0534] to-[#e94141] p-12 lg:flex">
          <div className="absolute -right-24 top-20 h-72 w-72 rounded-full border border-white/10" />

          <div className="absolute -right-12 top-32 h-48 w-48 rounded-full border border-white/10" />

          <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-purple-400/10 blur-3xl" />

          {/* Logo */}
          <div className="relative z-10 flex items-center gap-3">
            <div className="rounded-xl bg-white/15 p-3 backdrop-blur-sm">
              <ShoppingBag size={26} />
            </div>

            <div>
              <h1 className="text-xl font-bold">YourStore</h1>
              <p className="text-xs text-purple-200">ADMIN PORTAL</p>
            </div>
          </div>

          {/* Branding Content */}
          <div className="relative z-10 my-16">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-purple-100">
              <ShieldCheck size={15} />
              Secure Administration
            </span>

            <h2 className="mt-7 max-w-md text-4xl font-bold leading-tight xl:text-5xl">
              Manage your store. Grow your business.
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-purple-100/80">
              Everything you need to manage products, orders, customers,
              payments and your online store — all in one place.
            </p>

            <div className="mt-10 space-y-5">
              {[
                "Manage products and inventory",
                "Track orders and deliveries",
                "Monitor sales and transactions",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="rounded-full bg-white/15 p-1">
                    <CheckCircle2 size={15} />
                  </div>

                  <span className="text-sm text-purple-50">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="relative z-10 border-t border-white/15 pt-6">
            <p className="text-xs text-purple-200/70">
              © 2026 YourStore. All rights reserved.
            </p>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="flex items-center justify-center bg-white px-6 py-12 sm:px-12 lg:px-14">
          <div className="w-full max-w-md">
            {/* Mobile Logo */}
            <div className="mb-10 flex items-center gap-3 lg:hidden">
              <div className="rounded-xl bg-[#ED3237] p-3 text-white">
                <ShoppingBag size={23} />
              </div>

              <div>
                <h1 className="text-xl font-bold text-[#09032f]">YourStore</h1>
                <p className="text-xs text-gray-500">ADMIN PORTAL</p>
              </div>
            </div>

            {/* Heading */}
            <div className="mb-9">
              <span className="text-sm font-semibold uppercase tracking-widest text-[#09032fbf]">
                Welcome Back
              </span>

              <h2 className="mt-3 text-3xl font-bold text-[#09032fda] sm:text-4xl">
                Admin Login
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#ED3237]">
                Sign in to access your store dashboard and manage your business.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Address */}
              <div>
                <label
                  htmlFor="admin-email"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                  />

                  <input
                    id="admin-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@yourstore.com"
                    autoComplete="username"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-[#09032f] py-4 pl-12 pr-4 text-sm text-white outline-none transition placeholder:text-gray-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/10"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="admin-password"
                    className="text-sm font-medium text-gray-700"
                  >
                    Password
                  </label>

                  <a
                    href="/admin/forgot-password"
                    className="text-xs font-medium text-purple-600 transition hover:text-purple-800"
                  >
                    Forgot Password?
                  </a>
                </div>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-[#09032f] py-4 pl-12 pr-12 text-sm text-white outline-none transition placeholder:text-gray-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-white"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Admin Role */}
              <div>
                <label
                  htmlFor="admin-role"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Admin Role
                </label>

                <select
                className="w-full rounded-xl border border-gray-200 bg-[#09032f] py-4 pl-6 text-sm text-white outline-none transition placeholder:text-gray-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/10"
                  value={role}
                  onChange={(e) => setRole(e.target.value as "" | AdminRole)}
                 >
                  <option value="">Select Role</option>
                  <option value="superAdmin">Super Admin</option>
                  <option value="admin">Admin</option>
                </select>

                <p className="mt-2 text-xs text-gray-500">
                  Select the role assigned to your administrator account.
                </p>
              </div>

              {/* Remember Me */}
              <div className="flex items-center justify-between">
                <label className="flex cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-gray-300 accent-purple-600"
                  />

                  <span className="text-sm text-gray-600">Remember me</span>
                </label>

                <span className="text-xs text-gray-500">Admin access only</span>
              </div>

              {/* Error Message */}
              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-600"
                >
                  {error}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#ED3237] py-4 text-sm font-semibold text-white transition hover:bg-[#09032f] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Signing in..." : "Sign In to Dashboard"}

                {!loading && (
                  <ArrowRight
                    size={18}
                    className="transition group-hover:translate-x-1"
                  />
                )}
              </button>
            </form>

            {/* Security Notice */}
            {/* <div className="mt-8 flex items-start gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4">
              <ShieldCheck
                size={19}
                className="mt-0.5 shrink-0 text-green-600"
              />

              <div>
                <p className="text-sm font-medium text-gray-700">
                  Secure Admin Access
                </p>

                <p className="mt-1 text-xs leading-5 text-gray-500">
                  Your account access is determined by your assigned administrator role.
                </p>
              </div>
            </div> */}

            {/* Footer */}
            <p className="mt-8 text-center text-xs text-gray-500">
              © 2026 YourStore Admin. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
