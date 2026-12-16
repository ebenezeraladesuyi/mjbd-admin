import {
  DollarSign,
  ShoppingBag,
  Users,
  Package,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  Eye,
  Plus,
  // CheckCircle2,
  // Truck,
} from "lucide-react";
import { MdProductionQuantityLimits } from "react-icons/md";

import { useNavigate } from "react-router-dom";
const stats = [
  {
    title: "Total Revenue",
    value: "₦8,450,000",
    change: "+12.8%",
    positive: true,
    description: "Compared to last month",
    icon: DollarSign,
    iconBg: "bg-purple-500/10",
    iconColor: "text-purple-400",
  },
  {
    title: "Total Orders",
    value: "1,284",
    change: "+8.2%",
    positive: true,
    description: "Compared to last month",
    icon: ShoppingBag,
    iconBg: "bg-blue-500/10",
    iconColor: "text-blue-400",
  },
  {
    title: "Total Customers",
    value: "3,642",
    change: "+15.4%",
    positive: true,
    description: "Compared to last month",
    icon: Users,
    iconBg: "bg-pink-500/10",
    iconColor: "text-pink-400",
  },
  {
    title: "Total Products",
    value: "856",
    change: "-2.4%",
    positive: false,
    description: "Compared to last month",
    icon: Package,
    iconBg: "bg-orange-500/10",
    iconColor: "text-orange-400",
  },
];

// const salesData = [
//   { day: "Mon", sales: 45 },
//   { day: "Tue", sales: 65 },
//   { day: "Wed", sales: 52 },
//   { day: "Thu", sales: 85 },
//   { day: "Fri", sales: 68 },
//   { day: "Sat", sales: 95 },
//   { day: "Sun", sales: 75 },
// ];

const orders = [
  {
    id: "#ORD-1024",
    customer: "Michael Johnson",
    email: "michael@gmail.com",
    product: "Classic Oversized Hoodie",
    amount: "₦45,000",
    status: "Delivered",
    date: "Dec 01, 2026",
    initials: "MJ",
    color: "bg-purple-500/20 text-purple-400",
  },
  {
    id: "#ORD-1023",
    customer: "Sarah Williams",
    email: "sarah@gmail.com",
    product: "Women's Denim Jacket",
    amount: "₦38,500",
    status: "Processing",
    date: "Dec 01, 2026",
    initials: "SW",
    color: "bg-pink-500/20 text-pink-400",
  },
  {
    id: "#ORD-1022",
    customer: "David Anderson",
    email: "david@gmail.com",
    product: "Premium Cotton T-Shirt",
    amount: "₦18,000",
    status: "Shipped",
    date: "Nov 30, 2026",
    initials: "DA",
    color: "bg-blue-500/20 text-blue-400",
  },
  {
    id: "#ORD-1021",
    customer: "Emily Brown",
    email: "emily@gmail.com",
    product: "Women's Casual Sneakers",
    amount: "₦52,000",
    status: "Pending",
    date: "Nov 30, 2026",
    initials: "EB",
    color: "bg-orange-500/20 text-orange-400",
  },
  {
    id: "#ORD-1020",
    customer: "James Wilson",
    email: "james@gmail.com",
    product: "Slim Fit Chinos",
    amount: "₦32,000",
    status: "Delivered",
    date: "Nov 29, 2026",
    initials: "JW",
    color: "bg-green-500/20 text-green-400",
  },
];

const products = [
  {
    name: "Classic Oversized Hoodie",
    category: "Men's Fashion",
    price: "₦45,000",
    sold: 248,
    stock: 42,
    location: "Ekiti",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=120&h=120&fit=crop",
  },
  {
    name: "Women's Denim Jacket",
    category: "Women's Fashion",
    price: "₦38,500",
    sold: 186,
    stock: 8,
    location: "Lagos",
    image:
      "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=120&h=120&fit=crop",
  },
  {
    name: "Premium Cotton T-Shirt",
    category: "Men's Fashion",
    price: "₦18,000",
    sold: 164,
    stock: 65,
    location: "Abuja",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=120&h=120&fit=crop",
  },
  {
    name: "Casual Sneakers",
    category: "Footwear",
    price: "₦52,000",
    sold: 132,
    stock: 5,
    location: "Ibadan",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=120&h=120&fit=crop",
  },
];

const statusStyles: Record<string, string> = {
  Delivered: "bg-green-500/10 text-green-400",
  Processing: "bg-purple-500/10 text-purple-400",
  Shipped: "bg-blue-500/10 text-blue-400",
  Pending: "bg-orange-500/10 text-orange-400",
};

const AdminDashboard = () => {
  const navigate = useNavigate();
  return (
    <>
      <div className="max-w-full flex justify-center items-center ml-10 pt-10 pb-7">
        <div className="space-y-7 text-white ">
          {/* PAGE HEADER */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Dashboard Overview
              </h1>
              <p className="mt-2 text-sm text-gray-400">
                Welcome back! Here's what's happening with your clothing store.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => navigate("/addproduct")}
                className="flex items-center gap-2 rounded-xl bg-linear-to-r from-purple-600 to-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
              >
                <Plus size={17} />
                Add Product
              </button>
            </div>
          </div>

          {/* STAT CARDS */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-[#252541] bg-[#0D0D20] p-5 transition hover:border-purple-500/40"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-400">{stat.title}</p>

                    <div className={`rounded-xl p-2.5 ${stat.iconBg}`}>
                      <Icon size={20} className={stat.iconColor} />
                    </div>
                  </div>

                  <h2 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">
                    {stat.value}
                  </h2>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span
                      className={`flex items-center gap-1 text-xs font-semibold ${
                        stat.positive ? "text-green-400" : "text-red-400"
                      }`}
                    >
                      {stat.positive ? (
                        <TrendingUp size={14} />
                      ) : (
                        <TrendingDown size={14} />
                      )}
                      {stat.change}
                    </span>

                    <span className="text-xs text-gray-500">
                      {stat.description}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* SALES CHART + ORDER SUMMARY */}
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
            {/* SALES OVERVIEW */}
            {/* <div className="rounded-2xl border border-[#252541] bg-[#0D0D20] p-5 xl:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">
                Sales Overview
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Your store's sales performance this week
              </p>
            </div>

            <button className="rounded-lg p-2 text-gray-400 hover:bg-[#20203a]">
              <MoreHorizontal size={20} />
            </button>
          </div>

          <div className="mt-6">
            <p className="text-3xl font-bold">₦2,450,000</p>
            <p className="mt-2 flex items-center gap-1 text-xs text-green-400">
              <ArrowUpRight size={15} />
              18.5% increase from last week
            </p>
          </div> */}

            {/* BAR CHART */}
            {/* <div className="mt-8 flex h-[230px] items-end justify-between gap-3 border-b border-[#292943] pb-2">
            {salesData.map((item) => (
              <div
                key={item.day}
                className="flex h-full flex-1 flex-col items-center justify-end gap-3"
              >
                <div className="flex w-full flex-1 items-end justify-center">
                  <div
                    style={{ height: `${item.sales}%` }}
                    className={`w-full max-w-[42px] rounded-t-lg transition-all duration-300 ${
                      item.day === "Sat"
                        ? "bg-gradient-to-t from-purple-700 to-blue-400"
                        : "bg-gradient-to-t from-purple-600/50 to-blue-500/50 hover:from-purple-600 hover:to-blue-500"
                    }`}
                  />
                </div>

                <span className="text-xs text-gray-500">
                  {item.day}
                </span>
              </div>
            ))}
          </div> */}
            {/* </div> */}

            {/* ORDER SUMMARY */}
            {/* <div className="rounded-2xl border border-[#252541] bg-[#0D0D20] p-5"> */}
            {/* <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">
                Order Summary
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Current order statistics
              </p>
            </div>
            <ShoppingBag size={20} className="text-purple-400" />
          </div> */}

            {/* <div className="mt-7 space-y-6">
            {[
              {
                label: "Pending Orders",
                value: "24",
                width: "25%",
                color: "bg-orange-400",
                icon: Clock,
              },
              {
                label: "Processing",
                value: "48",
                width: "48%",
                color: "bg-purple-500",
                icon: Package,
              },
              {
                label: "Shipped",
                value: "36",
                width: "36%",
                color: "bg-blue-500",
                icon: Truck,
              },
              {
                label: "Delivered",
                value: "176",
                width: "85%",
                color: "bg-green-500",
                icon: CheckCircle2,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.label}>
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <Icon size={15} />
                      {item.label}
                    </div>
                    <span className="text-sm font-semibold text-white">
                      {item.value}
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-[#22223A]">
                    <div
                      style={{ width: item.width }}
                      className={`h-full rounded-full ${item.color}`}
                    />
                  </div>
                </div>
              );
            })}
          </div> */}

            {/* <button className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl border border-[#292943] py-3 text-sm text-gray-300 transition hover:border-purple-500 hover:text-white">
            View All Orders
            <ArrowUpRight size={16} />
          </button> */}
            {/* </div> */}
          </div>

          {/* RECENT ORDERS */}
          <div className="overflow-hidden rounded-2xl border border-[#252541] bg-[#0D0D20]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#252541] p-5">
              <div>
                <h2 className="text-lg font-semibold">Recent Orders</h2>
                <p className="mt-1 text-xs text-gray-500">
                  Track your latest customer purchases
                </p>
              </div>

              <button
                onClick={() => navigate("/orders")}
                className="flex items-center gap-2 text-sm font-medium text-purple-400 hover:text-purple-300"
              >
                View All
                <ArrowUpRight size={16} />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-212.5 text-left">
                <thead>
                  <tr className="border-b border-[#252541] text-xs uppercase tracking-wider text-gray-500">
                    <th className="px-5 py-4 font-medium">Order ID</th>
                    <th className="px-5 py-4 font-medium">Customer</th>
                    <th className="px-5 py-4 font-medium">Product</th>
                    <th className="px-5 py-4 font-medium">Amount</th>
                    <th className="px-5 py-4 font-medium">Date</th>
                    <th className="px-5 py-4 font-medium">Status</th>
                    <th className="px-5 py-4 font-medium">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {orders.map((order) => (
                    <tr
                      key={order.id}
                      className="border-b border-[#252541]/70 transition hover:bg-[#15152A]"
                    >
                      <td className="px-5 py-4 text-sm font-medium text-purple-400">
                        {order.id}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold ${order.color}`}
                          >
                            {order.initials}
                          </div>
                          <div>
                            <p className="whitespace-nowrap text-sm font-medium text-white">
                              {order.customer}
                            </p>
                            <p className="text-xs text-gray-500">
                              {order.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-sm text-gray-400">
                        {order.product}
                      </td>

                      <td className="px-5 py-4 text-sm font-semibold text-white">
                        {order.amount}
                      </td>

                      <td className="px-5 py-4 text-xs text-gray-500">
                        {order.date}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium ${statusStyles[order.status]}`}
                        >
                          {order.status}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <button className="rounded-lg p-2 text-gray-500 transition hover:bg-purple-500/10 hover:text-purple-400">
                          <Eye size={17} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* BOTTOM SECTION */}
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            {/* TOP SELLING PRODUCTS */}
            <div className="rounded-2xl border border-[#252541] bg-[#0D0D20] p-5">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold">All Products</h2>
                  <p className="mt-1 text-xs text-gray-500">Your items</p>
                </div>

                <button
                  onClick={() => navigate("/product")}
                  className="flex items-center gap-2 rounded-xl border border-[#292943] bg-[#111123] px-4 py-2.5 text-sm text-gray-300 transition hover:border-purple-500"
                >
                  <MdProductionQuantityLimits size={16} />
                  Products
                </button>
              </div>

              <div className="space-y-5">
                {products.map((product, index) => (
                  <div key={product.name} className="flex items-center gap-3">
                    <span className="text-xs text-gray-600">0{index + 1}</span>

                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-12 w-12 rounded-xl object-cover"
                    />

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-white">
                        {product.name}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {product.category}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-sm font-semibold text-white">
                        {product.price}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {product.sold} sold
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* LOW STOCK */}
            <div className="rounded-2xl border border-[#252541] bg-[#0D0D20] p-5">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold">Shipping</h2>
                  <p className="mt-1 text-xs text-gray-500">
                    Products In Transit
                  </p>
                </div>

                {/* <div className="rounded-xl bg-orange-500/10 p-2.5">
              <AlertTriangle size={20} className="text-orange-400" />
            </div> */}
              </div>

              <div className="space-y-5">
                {products
                  .filter((product) => product.stock <= 10)
                  .map((product) => (
                    <div key={product.name} className="flex items-center gap-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-12 w-12 rounded-xl object-cover"
                      />

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-white">
                          {product.name}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {product.category}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-sm font-bold text-orange-400">
                          {product.location}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">In Transit</p>
                      </div>
                    </div>
                  ))}
              </div>

              <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-orange-500/20 bg-orange-500/5 py-3 text-sm font-medium text-orange-400 transition hover:bg-orange-500/10">
                Update Shipping Status
                <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
