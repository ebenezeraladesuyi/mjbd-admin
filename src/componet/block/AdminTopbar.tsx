
import { useState } from "react";
import {
  Menu,
  Search,
  Bell,
  Mail,
  ChevronDown,
  Crown,
  Settings,
  User,
  LogOut,
} from "lucide-react";

interface AdminTopbarProps {
  onMenuClick?: () => void;
}

const AdminTopbar = ({ onMenuClick }: AdminTopbarProps) => {
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#252541] bg-[#080817]/95 backdrop-blur-xl">
      <div className="flex h-19 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

        {/* LEFT SIDE */}
        <div className="flex items-center gap-4">

          {/* Menu Button */}
          <button
            onClick={onMenuClick}
            className="rounded-xl border border-[#292943] bg-[#121225] p-2.5 text-gray-300 transition hover:border-purple-500 hover:text-white lg:hidden"
          >
            <Menu size={22} />
          </button>

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-purple-500 to-blue-600 text-2xl font-black text-white">
              L
            </div>

            <div className="hidden sm:block">
              <h1 className="text-xl font-bold tracking-tight text-white">
                Logo
              </h1>
              <p className="text-xs font-medium text-purple-400">
                Admin Panel
              </p>
            </div>
          </div>
        </div>

        {/* SEARCH BAR */}
        <div className="mx-4 hidden max-w-xl flex-1 md:block">
          <div className="flex items-center gap-3 rounded-xl border border-[#292943] bg-[#111123] px-4 py-3 transition focus-within:border-purple-500">
            <Search size={19} className="shrink-0 text-gray-500" />

            <input
              type="text"
              placeholder="Search users, campaigns, or transactions..."
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
            />

            <span className="hidden whitespace-nowrap rounded-md border border-[#33334e] px-2 py-1 text-xs text-gray-400 lg:block">
              Ctrl + K
            </span>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-3 sm:gap-5">

          {/* Notifications */}
          <button className="relative rounded-xl p-2 text-gray-400 transition hover:bg-[#17172e] hover:text-white">
            <Bell size={21} />
            <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
              3
            </span>
          </button>

          {/* Messages */}
          <button className="relative rounded-xl p-2 text-gray-400 transition hover:bg-[#17172e] hover:text-white">
            <Mail size={21} />
            <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-purple-500 text-[10px] font-bold text-white">
              5
            </span>
          </button>

          {/* Divider */}
          <div className="hidden h-9 w-px bg-[#292943] sm:block" />

          {/* ADMIN PROFILE */}
          <div className="relative">

            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-3 rounded-xl p-1.5 transition hover:bg-[#17172e]"
            >
              {/* Avatar */}
              <div className="relative">
                <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-purple-500 bg-linear-to-br from-purple-500 to-blue-600 text-sm font-bold text-white">
                  AO
                </div>

                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#080817] bg-green-500" />
              </div>

              {/* Admin Details */}
              <div className="hidden text-left lg:block">
                <p className="text-sm font-semibold text-white">
                  Ayodeji Olanrewaju
                </p>

                <p className="flex items-center gap-1 text-xs font-medium text-purple-400">
                  <Crown size={13} className="text-yellow-400" />
                  Super Admin
                </p>
              </div>

              <ChevronDown
                size={17}
                className={`hidden text-gray-400 transition sm:block ${
                  profileOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* PROFILE DROPDOWN */}
            {profileOpen && (
              <div className="absolute right-0 top-14 w-60 overflow-hidden rounded-xl border border-[#292943] bg-[#111123] shadow-2xl shadow-black/40">

                <div className="border-b border-[#292943] p-4">
                  <p className="font-semibold text-white">
                    Ayodeji Olanrewaju
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    admin@raiding.com
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-purple-500/10 px-3 py-1 text-xs text-purple-400">
                    <Crown size={12} />
                    Super Admin
                  </span>
                </div>

                <div className="p-2">
                  <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-300 transition hover:bg-[#20203a] hover:text-white">
                    <User size={17} />
                    My Profile
                  </button>

                  <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-300 transition hover:bg-[#20203a] hover:text-white">
                    <Settings size={17} />
                    Account Settings
                  </button>

                  <div className="my-2 border-t border-[#292943]" />

                  <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-400 transition hover:bg-red-500/10">
                    <LogOut size={17} />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MOBILE SEARCH */}
      <div className="px-4 pb-3 md:hidden">
        <div className="flex items-center gap-3 rounded-xl border border-[#292943] bg-[#111123] px-4 py-2.5">
          <Search size={18} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search dashboard..."
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
          />
        </div>
      </div>
    </header>
  );
};

export default AdminTopbar;
