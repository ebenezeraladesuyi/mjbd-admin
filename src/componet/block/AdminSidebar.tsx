import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  CreditCard,
  ChevronDown,
  Store,
  Truck,
} from "lucide-react";
import { IoPersonAddSharp } from "react-icons/io5";
import { MdAddShoppingCart } from "react-icons/md";

interface AdminSidebarProps {
  onNavigate?: (page: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

const AdminSidebar = ({
  onNavigate,
  isOpen = true,
  onClose,
}: AdminSidebarProps) => {
  const [openGroups, setOpenGroups] = useState(["Store Management"]);

  const navigate = useNavigate();
  const location = useLocation();

  // Toggle sidebar groups
  const toggleGroup = (group: string) => {
    setOpenGroups((prev) =>
      prev.includes(group)
        ? prev.filter((item) => item !== group)
        : [...prev, group],
    );
  };

  // Sidebar navigation links
  const navLinks = [
    {
      title: "OVERVIEW",
      items: [
        {
          name: "Dashboard",
          icon: LayoutDashboard,
          path: "/dashboard",
        },
        {
          name: "Create Admin",
          icon: IoPersonAddSharp,
          path: "/Createsbuadmin",
        },
      ],
    },
    {
      title: "STORE MANAGEMENT",
      group: "Store Management",
      items: [
        {
          name: "Products",
          icon: Package,
          path: "/product",
        },
        {
          name: "Add Product",
          icon: MdAddShoppingCart,
          path: "/addproduct",
        },
        {
          name: "Orders",
          icon: ShoppingCart,
          path: "/orders",
          badge: "12",
        },
        {
          name: "Shipping",
          icon: Truck,
          path: "/shipping",
        },
        {
          name: "Payments",
          icon: CreditCard,
          path: "/payment",
        },
      ],
    },
  ];

  // Navigate to selected page
  const handleNavigate = (name: string, path: string) => {
    navigate(path);
    onNavigate?.(name);
    onClose?.();
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed left-0 top-0 z-50 flex h-screen w-67.5
          flex-col border-r border-[#252541] bg-[#09032F]
          transition-transform duration-300
          lg:sticky lg:top-0 lg:z-30 lg:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        {/* HEADER */}
        <div className="flex h-19 items-center justify-between border-b border-[#252541] px-5">
          <div>
            <h2 className="text-sm font-bold tracking-wider text-white">
              STORE MANAGEMENT
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Manage your online store
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-gray-400 hover:bg-[#20203a] hover:text-white lg:hidden"
          >
            ✕
          </button>
        </div>

        {/* NAVIGATION */}
        <nav className="flex-1 space-y-6 overflow-y-auto px-4 py-6">
          {navLinks.map((section) => {
            const isGroupOpen = openGroups.includes(section.group || "");

            return (
              <div key={section.title}>
                {/* Section Heading */}
                <div className="mb-3 flex items-center justify-between px-3">
                  <p className="text-[10px] font-bold tracking-[2px] text-gray-500">
                    {section.title}
                  </p>

                  {section.group && (
                    <button
                      type="button"
                      onClick={() => toggleGroup(section.group!)}
                      aria-label="Toggle store management"
                      className="text-gray-500 hover:text-white"
                    >
                      <ChevronDown
                        size={15}
                        className={`transition-transform ${
                          isGroupOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>

                {/* Navigation Items */}
                {(!section.group || isGroupOpen) && (
                  <div className="space-y-1">
                    {section.items.map((item) => {
                      const Icon = item.icon;

                      // Check active route
                      const active = location.pathname === item.path;

                      return (
                        <button
                          type="button"
                          key={item.path}
                          onClick={() => handleNavigate(item.name, item.path)}
                          className={`
                            group relative flex w-full items-center gap-3
                            rounded-xl px-3 py-3 text-sm font-medium
                            transition-all duration-200
                            ${
                              active
                                ? "bg-linear-to-r from-purple-600/20 to-blue-600/10 text-purple-400"
                                : "text-gray-400 hover:bg-[#19192F] hover:text-white"
                            }
                          `}
                        >
                          {/* Active Indicator */}
                          {active && (
                            <span className="absolute left-0 top-2 h-7 w-1 rounded-r-full bg-purple-500" />
                          )}

                          {/* Icon */}
                          <Icon
                            size={19}
                            className={
                              active
                                ? "text-purple-400"
                                : "text-gray-500 group-hover:text-purple-400"
                            }
                          />

                          {/* Page Name */}
                          <span className="flex-1 text-left">{item.name}</span>

                          {/* Notification Badge */}
                          {"badge" in item && item.badge && (
                            <span className="rounded-full bg-purple-500/15 px-2 py-0.5 text-[10px] font-bold text-purple-400">
                              {item.badge}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* FOOTER */}
        <div className="border-t border-[#252541] p-4">
          <div className="rounded-xl border border-purple-500/20 bg-linear-to-br from-purple-500/10 to-blue-500/5 p-4">
            <div className="mb-2 flex items-center gap-2">
              <Store size={18} className="text-purple-400" />

              <span className="text-xs font-semibold text-white">
                Store Status
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-green-500" />

              <span className="text-xs text-gray-400">
                Store is operational
              </span>
            </div>

            <p className="mt-3 text-[10px] text-gray-600">Store Admin v1.0.0</p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;
