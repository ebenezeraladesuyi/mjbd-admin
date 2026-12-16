import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

import {
  ArrowLeft,
  ShieldCheck,
  UserPlus,
  User,
  Mail,
  Eye,
  EyeOff,
  Shield,
} from "lucide-react";

import { createAdmin } from "../../utility/api";
import { toast } from "react-toastify";

const CreateSubAdmin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  type AdminFormData = {
    name: string;
    email: string;
    password: string;
    role: "admin";
  };

  const [formData, setFormData] = useState<AdminFormData>({
    name: "",
    email: "",
    password: "",
    role: "admin",
  });

  // Handle input changes
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Submit form
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      // Prepare admin information
      const adminData = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
        role: formData.role,
      };

      // Basic validation
      if (!adminData.name || !adminData.email || !adminData.password) {
        toast.error("Please complete all required fields.");
        return;
      }

      // console.log("Creating admin:", {
      //   ...adminData,
      //   password: "[HIDDEN]",
      // });

      // Send request to backend
      const response = await createAdmin(adminData);

      console.log("Admin created:", response);

      toast.success("Admin created successfully!");

      // Reset form
      setFormData({
        name: "",
        email: "",
        password: "",
        role: "admin",
      });

      setShowPassword(false);
    } catch (error: unknown) {
      console.error("Create admin error:", error);

      if (typeof error === "object" && error !== null && "response" in error) {
        const axiosError = error as {
          response?: {
            data?: {
              message?: string;
              error?: string;
            };
            status?: number;
          };
        };

        console.error("Backend response:", axiosError.response?.data);
        console.error("Status:", axiosError.response?.status);

        toast.error(
          axiosError.response?.data?.message ||
            axiosError.response?.data?.error ||
            "Failed to create admin. Please try again.",
        );
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "w-full rounded-xl border border-white/10 bg-[#111126] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-purple-500";

  const labelStyle = "mb-2 block text-sm font-medium text-gray-300";

  return (
    <div className="min-h-screen bg-[#080817] px-4 py-6 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <button
              type="button"
              onClick={() => window.history.back()}
              className="mb-4 flex items-center gap-2 text-sm text-gray-400 transition hover:text-white"
            >
              <ArrowLeft size={17} />
              Back to Admins
            </button>

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-purple-500/10 p-3 text-purple-400">
                <ShieldCheck size={25} />
              </div>

              <div>
                <h1 className="text-2xl font-bold sm:text-3xl">
                  Create Sub Admin
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                  Add a team member and control their store access.
                </p>
              </div>
            </div>
          </div>

          <span className="flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-2 text-xs font-medium text-purple-300">
            <Shield size={15} />
            Administrator Access
          </span>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            {/* Main Content */}
            <div className="space-y-6 xl:col-span-2">
              {/* Personal Information */}
              <section className="rounded-2xl border border-white/10 bg-[#0D0D20] p-5 sm:p-6">
                <div className="mb-6 flex items-center gap-3">
                  <div className="rounded-xl bg-purple-500/10 p-3 text-purple-400">
                    <User size={20} />
                  </div>

                  <div>
                    <h2 className="font-semibold">Personal Information</h2>

                    <p className="text-xs text-gray-500">
                      Enter the staff member's basic details.
                    </p>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Full Name */}
                  <div className="sm:col-span-2">
                    <label className={labelStyle}>Full Name *</label>

                    <input
                      required
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter full name"
                      className={inputStyle}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className={labelStyle}>Email Address *</label>

                    <div className="relative">
                      <Mail
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                      />

                      <input
                        required
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="staff@example.com"
                        className={`${inputStyle} pl-11`}
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <label className={labelStyle}>Password *</label>

                    <div className="relative">
                      <input
                        required
                        minLength={8}
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter a secure password"
                        className={`${inputStyle} pr-12`}
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>

                    <p className="mt-2 text-xs text-gray-500">
                      Use at least 8 characters.
                    </p>
                  </div>

                  {/* Admin Role */}
                  <div>
                    <label className={labelStyle}>Admin Role</label>

                    <select
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      className={inputStyle}
                    >
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                </div>
              </section>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-4 text-sm font-semibold transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Creating Admin..." : "Create Admin"}

                <UserPlus size={18} />
              </button>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              <div className="rounded-2xl border border-white/10 bg-[#0D0D20] p-5">
                <div className="mb-3 flex items-center gap-2 text-purple-400">
                  <ShieldCheck size={20} />
                  <h3 className="font-semibold text-white">Admin Security</h3>
                </div>

                <p className="text-sm leading-6 text-gray-400">
                  Only give staff members the access they need to perform their
                  responsibilities.
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateSubAdmin;
