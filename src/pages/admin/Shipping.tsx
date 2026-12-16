// import React from 'react'
import { useMemo, useState } from "react";
import {
  Search,
  Truck,
  Package,
  Clock,
  CheckCircle,
  MapPin,
  Phone,
  User,
  X,
  Eye,
  MoreHorizontal,
  Download,
  Navigation,
} from "lucide-react";

type ShippingStatus =
  | "Preparing"
  | "Ready for Pickup"
  | "In Transit"
  | "Out for Delivery"
  | "Delivered"
  | "Delayed";

type Shipment = {
  id: string;
  orderId: string;
  customer: string;
  phone: string;
  address: string;
  city: string;
  items: number;
  courier: string;
  trackingNumber: string;
  date: string;
  estimatedDate: string;
  status: ShippingStatus;
  cost: number;
};

const initialShipments: Shipment[] = [
  {
    id: "SHP-1001",
    orderId: "ORD-1001",
    customer: "John Williams",
    phone: "+234 801 234 5678",
    address: "12 Admiralty Way, Lekki Phase 1",
    city: "Lagos",
    items: 2,
    courier: "GIG Logistics",
    trackingNumber: "GIG-8291034",
    date: "Dec 01, 2026",
    estimatedDate: "Dec 03, 2026",
    status: "In Transit",
    cost: 3500,
  },
  {
    id: "SHP-1002",
    orderId: "ORD-1002",
    customer: "Sarah Johnson",
    phone: "+234 803 456 7890",
    address: "15 Allen Avenue, Ikeja",
    city: "Lagos",
    items: 3,
    courier: "Kwik Delivery",
    trackingNumber: "KWK-7291034",
    date: "Dec 02, 2026",
    estimatedDate: "Dec 03, 2026",
    status: "Preparing",
    cost: 2500,
  },
  {
    id: "SHP-1003",
    orderId: "ORD-1003",
    customer: "Michael Brown",
    phone: "+234 805 123 4567",
    address: "24 Aminu Kano Crescent, Wuse 2",
    city: "Abuja",
    items: 1,
    courier: "GIG Logistics",
    trackingNumber: "GIG-8291035",
    date: "Dec 01, 2026",
    estimatedDate: "Dec 05, 2026",
    status: "Out for Delivery",
    cost: 5000,
  },
  {
    id: "SHP-1004",
    orderId: "ORD-1004",
    customer: "Grace Thompson",
    phone: "+234 807 234 5678",
    address: "8 Herbert Macaulay Way, Yaba",
    city: "Lagos",
    items: 2,
    courier: "DHL",
    trackingNumber: "DHL-6291034",
    date: "Nov 30, 2026",
    estimatedDate: "Dec 02, 2026",
    status: "Delivered",
    cost: 4500,
  },
  {
    id: "SHP-1005",
    orderId: "ORD-1005",
    customer: "David Wilson",
    phone: "+234 809 876 5432",
    address: "14 Trans Amadi Road",
    city: "Port Harcourt",
    items: 4,
    courier: "GIG Logistics",
    trackingNumber: "GIG-8291036",
    date: "Nov 29, 2026",
    estimatedDate: "Dec 03, 2026",
    status: "Delayed",
    cost: 6000,
  },
  {
    id: "SHP-1006",
    orderId: "ORD-1006",
    customer: "Esther Adams",
    phone: "+234 802 987 6543",
    address: "22 Bode Thomas Street, Surulere",
    city: "Lagos",
    items: 1,
    courier: "Kwik Delivery",
    trackingNumber: "KWK-7291035",
    date: "Dec 02, 2026",
    estimatedDate: "Dec 04, 2026",
    status: "Ready for Pickup",
    cost: 3000,
  },
];

const statuses: ShippingStatus[] = [
  "Preparing",
  "Ready for Pickup",
  "In Transit",
  "Out for Delivery",
  "Delivered",
  "Delayed",
];

const statusStyles: Record<ShippingStatus, string> = {
  Preparing: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  "Ready for Pickup":
    "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "In Transit":
    "bg-purple-500/10 text-purple-400 border-purple-500/20",
  "Out for Delivery":
    "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  Delivered:
    "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  Delayed: "bg-red-500/10 text-red-400 border-red-500/20",
};

const formatPrice = (amount: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);

const Shipping = () => {

     const [shipments, setShipments] = useState(initialShipments);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedShipment, setSelectedShipment] =
    useState<Shipment | null>(null);
  const [menuId, setMenuId] = useState<string | null>(null);
  const [courierFilter, setCourierFilter] = useState("All");

  const filteredShipments = useMemo(() => {
    return shipments.filter((shipment) => {
      const term = search.toLowerCase();

      const matchesSearch =
        shipment.id.toLowerCase().includes(term) ||
        shipment.orderId.toLowerCase().includes(term) ||
        shipment.customer.toLowerCase().includes(term) ||
        shipment.trackingNumber.toLowerCase().includes(term);

      const matchesStatus =
        filter === "All" || shipment.status === filter;

      const matchesCourier =
        courierFilter === "All" || shipment.courier === courierFilter;

      return matchesSearch && matchesStatus && matchesCourier;
    });
  }, [shipments, search, filter, courierFilter]);

  const updateStatus = (id: string, status: ShippingStatus) => {
    setShipments((previous) =>
      previous.map((shipment) =>
        shipment.id === id ? { ...shipment, status } : shipment
      )
    );

    setSelectedShipment((previous) =>
      previous?.id === id ? { ...previous, status } : previous
    );

    setMenuId(null);
  };

  const stats = [
    {
      label: "Total Shipments",
      value: shipments.length,
      icon: Package,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
    },
    {
      label: "Preparing",
      value: shipments.filter((s) => s.status === "Preparing").length,
      icon: Clock,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
    },
    {
      label: "In Transit",
      value: shipments.filter(
        (s) => s.status === "In Transit" || s.status === "Out for Delivery"
      ).length,
      icon: Truck,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
    {
      label: "Delivered",
      value: shipments.filter((s) => s.status === "Delivered").length,
      icon: CheckCircle,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
  ];

  const exportShipments = () => {
    const headers = [
      "Shipment ID",
      "Order ID",
      "Customer",
      "City",
      "Courier",
      "Tracking Number",
      "Shipping Date",
      "Estimated Delivery",
      "Status",
      "Shipping Cost",
    ];

    const rows = filteredShipments.map((s) => [
      s.id,
      s.orderId,
      s.customer,
      s.city,
      s.courier,
      s.trackingNumber,
      s.date,
      s.estimatedDate,
      s.status,
      s.cost,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "shipping-records.csv";
    link.click();
    URL.revokeObjectURL(url);
  };
  return (
    <div>

        <div className="min-h-screen bg-[#080817] p-4 text-white sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">
            Shipping & Delivery
          </h1>
          <p className="mt-2 text-sm text-gray-400">
            Manage shipments, delivery partners and customer deliveries.
          </p>
        </div>

        <button
          onClick={exportShipments}
          className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#111126] px-5 py-3 text-sm font-medium transition hover:bg-white/10"
        >
          <Download size={17} />
          Export Shipments
        </button>
      </div>

      {/* Statistics */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-[#101024] p-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">{stat.label}</p>
                  <h2 className="mt-3 text-3xl font-bold">{stat.value}</h2>
                </div>

                <div className={`rounded-xl p-3 ${stat.bg}`}>
                  <Icon size={23} className={stat.color} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Delivery Overview */}
      <div className="mb-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-[#101024] p-5 lg:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-semibold">Delivery Overview</h2>
              <p className="mt-1 text-sm text-gray-500">
                Current shipment progress
              </p>
            </div>
            <Navigation className="text-purple-400" size={21} />
          </div>

          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
            {statuses.slice(0, 3).map((status) => {
              const count = shipments.filter(
                (s) => s.status === status
              ).length;

              return (
                <div key={status}>
                  <p className="text-xs text-gray-500">{status}</p>
                  <p className="mt-2 text-2xl font-bold">{count}</p>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-purple-500"
                      style={{
                        width: `${
                          shipments.length
                            ? (count / shipments.length) * 100
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-purple-500/20 bg-linear-to-br from-purple-600/20 to-[#101024] p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-purple-500/20 p-3">
              <Truck size={23} className="text-purple-300" />
            </div>
            <div>
              <h3 className="font-semibold">Delivery Partners</h3>
              <p className="text-xs text-gray-400">Available couriers</p>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {["GIG Logistics", "Kwik Delivery", "DHL"].map((courier) => (
              <div
                key={courier}
                className="flex items-center justify-between rounded-lg border border-white/10 bg-black/10 px-3 py-3"
              >
                <span className="text-sm text-gray-300">{courier}</span>
                <CheckCircle size={16} className="text-emerald-400" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Shipments Table */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#101024]">
        <div className="flex flex-col gap-4 border-b border-white/10 p-5 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="text-lg font-semibold">All Shipments</h2>
            <p className="mt-1 text-sm text-gray-400">
              Track and manage customer deliveries.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search shipment..."
                className="w-full rounded-xl border border-white/10 bg-[#080817] py-3 pl-10 pr-4 text-sm outline-none placeholder:text-gray-600 focus:border-purple-500 sm:w-56"
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#080817] px-4 py-3 text-sm outline-none focus:border-purple-500"
            >
              <option value="All">All Statuses</option>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>

            <select
              value={courierFilter}
              onChange={(e) => setCourierFilter(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#080817] px-4 py-3 text-sm outline-none focus:border-purple-500"
            >
              <option value="All">All Couriers</option>
              <option value="GIG Logistics">GIG Logistics</option>
              <option value="Kwik Delivery">Kwik Delivery</option>
              <option value="DHL">DHL</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-262.5 text-left">
            <thead className="bg-white/3 text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-6 py-4 font-medium">Shipment</th>
                <th className="px-6 py-4 font-medium">Customer</th>
                <th className="px-6 py-4 font-medium">Destination</th>
                <th className="px-6 py-4 font-medium">Courier</th>
                <th className="px-6 py-4 font-medium">Tracking ID</th>
                <th className="px-6 py-4 font-medium">Delivery Date</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 text-right font-medium">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/6">
              {filteredShipments.map((shipment) => (
                <tr
                  key={shipment.id}
                  className="transition hover:bg-white/2.5"
                >
                  <td className="px-6 py-5">
                    <p className="font-semibold text-purple-400">
                      {shipment.id}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {shipment.orderId}
                    </p>
                  </td>

                  <td className="px-6 py-5">
                    <p className="font-medium">{shipment.customer}</p>
                    <p className="mt-1 text-xs text-gray-500">
                      {shipment.phone}
                    </p>
                  </td>

                  <td className="px-6 py-5">
                    <p className="text-sm text-gray-300">{shipment.city}</p>
                    <p className="mt-1 text-xs text-gray-500">
                      {shipment.address}
                    </p>
                  </td>

                  <td className="px-6 py-5 text-sm text-gray-300">
                    {shipment.courier}
                  </td>

                  <td className="px-6 py-5 text-sm text-gray-400">
                    {shipment.trackingNumber}
                  </td>

                  <td className="px-6 py-5 text-sm text-gray-400">
                    {shipment.estimatedDate}
                  </td>

                  <td className="px-6 py-5">
                    <span
                      className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-medium ${statusStyles[shipment.status]}`}
                    >
                      {shipment.status}
                    </span>
                  </td>

                  <td className="px-6 py-5">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => setSelectedShipment(shipment)}
                        title="View shipment"
                        className="rounded-lg border border-white/10 p-2 text-gray-400 transition hover:border-purple-500/40 hover:text-purple-400"
                      >
                        <Eye size={17} />
                      </button>

                      <div className="relative">
                        <button
                          onClick={() =>
                            setMenuId(
                              menuId === shipment.id ? null : shipment.id
                            )
                          }
                          title="Update status"
                          className="rounded-lg border border-white/10 p-2 text-gray-400 hover:text-white"
                        >
                          <MoreHorizontal size={17} />
                        </button>

                        {menuId === shipment.id && (
                          <div className="absolute right-0 top-11 z-20 w-52 rounded-xl border border-white/10 bg-[#191932] p-2 shadow-2xl">
                            {statuses.map((status) => (
                              <button
                                key={status}
                                onClick={() =>
                                  updateStatus(shipment.id, status)
                                }
                                className="block w-full rounded-lg px-3 py-2 text-left text-sm text-gray-300 hover:bg-white/10 hover:text-white"
                              >
                                Mark as {status}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredShipments.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="px-6 py-16 text-center text-gray-500"
                  >
                    <Package size={32} className="mx-auto mb-3 opacity-40" />
                    No shipments found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-white/10 px-5 py-4 text-sm text-gray-500">
          Showing {filteredShipments.length} shipment(s)
        </div>
      </div>

      {/* Shipment Details Modal */}
      {selectedShipment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-[#101024]">
            <div className="flex items-center justify-between border-b border-white/10 p-5">
              <div>
                <h2 className="text-xl font-bold">Shipment Details</h2>
                <p className="mt-1 text-sm text-purple-400">
                  {selectedShipment.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedShipment(null)}
                className="rounded-lg border border-white/10 p-2 text-gray-400 hover:text-white"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-6 p-5">
              {/* Tracking Information */}
              <div className="rounded-xl border border-purple-500/20 bg-purple-500/5 p-5">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-purple-500/15 p-3">
                    <Truck size={22} className="text-purple-400" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Tracking Number</p>
                    <h3 className="font-semibold">
                      {selectedShipment.trackingNumber}
                    </h3>
                  </div>
                </div>

                <div className="mt-5">
                  <p className="mb-2 text-xs text-gray-500">
                    Current shipping status
                  </p>
                  <span
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium ${statusStyles[selectedShipment.status]}`}
                  >
                    {selectedShipment.status}
                  </span>
                </div>
              </div>

              {/* Customer */}
              <div>
                <h3 className="mb-4 font-semibold">Customer Information</h3>
                <div className="space-y-3 text-sm text-gray-300">
                  <p className="flex items-center gap-3">
                    <User size={16} className="text-purple-400" />
                    {selectedShipment.customer}
                  </p>
                  <p className="flex items-center gap-3">
                    <Phone size={16} className="text-purple-400" />
                    {selectedShipment.phone}
                  </p>
                  <p className="flex items-start gap-3">
                    <MapPin size={16} className="mt-0.5 text-purple-400" />
                    {selectedShipment.address}, {selectedShipment.city}
                  </p>
                </div>
              </div>

              {/* Shipping Details */}
              <div className="rounded-xl border border-white/10 bg-[#080817] p-4">
                <h3 className="mb-4 font-semibold">Delivery Information</h3>

                <div className="space-y-4 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-500">Order ID</span>
                    <span>{selectedShipment.orderId}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-500">Courier</span>
                    <span>{selectedShipment.courier}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-500">Items</span>
                    <span>{selectedShipment.items} items</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-500">Shipping Date</span>
                    <span>{selectedShipment.date}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-500">Estimated Delivery</span>
                    <span>{selectedShipment.estimatedDate}</span>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-white/10 pt-4">
                    <span className="font-medium">Shipping Cost</span>
                    <span className="font-bold text-purple-400">
                      {formatPrice(selectedShipment.cost)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Update Status */}
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Update Shipping Status
                </label>
                <select
                  value={selectedShipment.status}
                  onChange={(e) =>
                    updateStatus(
                      selectedShipment.id,
                      e.target.value as ShippingStatus
                    )
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#080817] px-4 py-3 text-sm outline-none focus:border-purple-500"
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-end border-t border-white/10 p-5">
              <button
                onClick={() => setSelectedShipment(null)}
                className="rounded-xl bg-purple-600 px-6 py-3 text-sm font-semibold transition hover:bg-purple-500"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>

    </div>
  )
}

export default Shipping