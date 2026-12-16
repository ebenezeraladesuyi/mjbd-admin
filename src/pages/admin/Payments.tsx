// import React from 'react'
import { useMemo, useState } from "react";
import {
  Search,
  Download,
  CreditCard,
  Wallet,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  MoreHorizontal,
  X,
  Calendar,
  User,
  Mail,
  ShoppingBag,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
  Banknote,
} from "lucide-react";

type PaymentStatus = "Successful" | "Pending" | "Failed" | "Refunded";

type Payment = {
  id: string;
  orderId: string;
  customer: string;
  email: string;
  date: string;
  method: string;
  amount: number;
  fee: number;
  status: PaymentStatus;
  reference: string;
};

const initialPayments: Payment[] = [
  {
    id: "PAY-1001",
    orderId: "ORD-1001",
    customer: "John Williams",
    email: "john@example.com",
    date: "Dec 02, 2026",
    method: "Card",
    amount: 85000,
    fee: 1275,
    status: "Successful",
    reference: "PAY-REF-8291034",
  },
  {
    id: "PAY-1002",
    orderId: "ORD-1002",
    customer: "Sarah Johnson",
    email: "sarah@example.com",
    date: "Dec 02, 2026",
    method: "Bank Transfer",
    amount: 125000,
    fee: 1875,
    status: "Successful",
    reference: "PAY-REF-7291034",
  },
  {
    id: "PAY-1003",
    orderId: "ORD-1003",
    customer: "Michael Brown",
    email: "michael@example.com",
    date: "Dec 01, 2026",
    method: "Card",
    amount: 45000,
    fee: 0,
    status: "Pending",
    reference: "PAY-REF-6291034",
  },
  {
    id: "PAY-1004",
    orderId: "ORD-1004",
    customer: "Grace Thompson",
    email: "grace@example.com",
    date: "Dec 01, 2026",
    method: "USSD",
    amount: 98000,
    fee: 1470,
    status: "Successful",
    reference: "PAY-REF-5291034",
  },
  {
    id: "PAY-1005",
    orderId: "ORD-1005",
    customer: "David Wilson",
    email: "david@example.com",
    date: "Nov 30, 2026",
    method: "Card",
    amount: 165000,
    fee: 2475,
    status: "Refunded",
    reference: "PAY-REF-4291034",
  },
  {
    id: "PAY-1006",
    orderId: "ORD-1006",
    customer: "Esther Adams",
    email: "esther@example.com",
    date: "Nov 29, 2026",
    method: "Bank Transfer",
    amount: 35000,
    fee: 525,
    status: "Failed",
    reference: "PAY-REF-3291034",
  },
  {
    id: "PAY-1007",
    orderId: "ORD-1007",
    customer: "Daniel James",
    email: "daniel@example.com",
    date: "Nov 28, 2026",
    method: "Card",
    amount: 72000,
    fee: 1080,
    status: "Successful",
    reference: "PAY-REF-2291034",
  },
];

const statusStyles: Record<PaymentStatus, string> = {
  Successful: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  Pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  Failed: "bg-red-500/10 text-red-400 border-red-500/20",
  Refunded: "bg-purple-500/10 text-purple-400 border-purple-500/20",
};

const formatPrice = (amount: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);

const Payments = () => {

      const [payments, setPayments] = useState<Payment[]>(initialPayments);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [methodFilter, setMethodFilter] = useState("All");
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  const [menuId, setMenuId] = useState<string | null>(null);

  const filteredPayments = useMemo(() => {
    return payments.filter((payment) => {
      const term = search.toLowerCase();

      const matchesSearch =
        payment.id.toLowerCase().includes(term) ||
        payment.orderId.toLowerCase().includes(term) ||
        payment.customer.toLowerCase().includes(term) ||
        payment.email.toLowerCase().includes(term) ||
        payment.reference.toLowerCase().includes(term);

      const matchesStatus =
        statusFilter === "All" || payment.status === statusFilter;

      const matchesMethod =
        methodFilter === "All" || payment.method === methodFilter;

      return matchesSearch && matchesStatus && matchesMethod;
    });
  }, [payments, search, statusFilter, methodFilter]);

  const successfulPayments = payments.filter(
    (payment) => payment.status === "Successful"
  );

  const totalRevenue = successfulPayments.reduce(
    (total, payment) => total + payment.amount,
    0
  );

  const totalFees = successfulPayments.reduce(
    (total, payment) => total + payment.fee,
    0
  );

  const totalRefunded = payments
    .filter((payment) => payment.status === "Refunded")
    .reduce((total, payment) => total + payment.amount, 0);

  const stats = [
    {
      label: "Total Revenue",
      value: formatPrice(totalRevenue),
      icon: TrendingUp,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      note: "Successful payments",
    },
    {
      label: "Transactions",
      value: payments.length.toString(),
      icon: CreditCard,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
      note: "All recorded payments",
    },
    {
      label: "Pending Payments",
      value: payments
        .filter((p) => p.status === "Pending")
        .length.toString(),
      icon: Clock,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
      note: "Awaiting confirmation",
    },
    {
      label: "Total Refunded",
      value: formatPrice(totalRefunded),
      icon: RefreshCw,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
      note: "Refunded transactions",
    },
  ];

  const updateStatus = (id: string, status: PaymentStatus) => {
    setPayments((previous) =>
      previous.map((payment) =>
        payment.id === id ? { ...payment, status } : payment
      )
    );

    setSelectedPayment((previous) =>
      previous?.id === id ? { ...previous, status } : previous
    );

    setMenuId(null);
  };

  const exportPayments = () => {
    const headers = [
      "Payment ID",
      "Order ID",
      "Customer",
      "Email",
      "Date",
      "Method",
      "Amount",
      "Fee",
      "Status",
      "Reference",
    ];

    const rows = filteredPayments.map((payment) => [
      payment.id,
      payment.orderId,
      payment.customer,
      payment.email,
      payment.date,
      payment.method,
      payment.amount,
      payment.fee,
      payment.status,
      payment.reference,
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
    link.download = "payment-transactions.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div>

        <div className="min-h-screen bg-[#080817] p-4 text-white sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Payments</h1>
          <p className="mt-2 text-sm text-gray-400">
            Monitor transactions, revenue, payment methods and refunds.
          </p>
        </div>

        <button
          onClick={exportPayments}
          className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#111126] px-5 py-3 text-sm font-medium transition hover:bg-white/10"
        >
          <Download size={17} />
          Export Transactions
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
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-400">{stat.label}</p>
                  <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                    {stat.value}
                  </h2>
                  <p className="mt-2 text-xs text-gray-500">{stat.note}</p>
                </div>

                <div className={`rounded-xl p-3 ${stat.bg}`}>
                  <Icon size={22} className={stat.color} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Revenue Summary */}
      <div className="mb-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-600/15 to-[#101024] p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Net Revenue</p>
              <h2 className="mt-3 text-3xl font-bold">
                {formatPrice(totalRevenue - totalFees)}
              </h2>
              <p className="mt-2 text-xs text-gray-500">
                Successful payments minus recorded transaction fees
              </p>
            </div>

            <div className="rounded-xl bg-emerald-500/10 p-3">
              <Wallet size={25} className="text-emerald-400" />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
            <div>
              <p className="text-xs text-gray-500">Gross Revenue</p>
              <p className="mt-2 font-semibold">
                {formatPrice(totalRevenue)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Transaction Fees</p>
              <p className="mt-2 font-semibold">
                {formatPrice(totalFees)}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#101024] p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-purple-500/10 p-3">
              <Banknote size={22} className="text-purple-400" />
            </div>
            <div>
              <h3 className="font-semibold">Payment Methods</h3>
              <p className="text-xs text-gray-500">Recorded transactions</p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {["Card", "Bank Transfer", "USSD"].map((method) => {
              const count = payments.filter(
                (payment) => payment.method === method
              ).length;

              const percentage = payments.length
                ? (count / payments.length) * 100
                : 0;

              return (
                <div key={method}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-gray-300">{method}</span>
                    <span className="text-gray-400">{count}</span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-purple-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Transactions */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#101024]">
        <div className="flex flex-col gap-4 border-b border-white/10 p-5 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="text-lg font-semibold">All Transactions</h2>
            <p className="mt-1 text-sm text-gray-400">
              View and manage customer payments.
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
                placeholder="Search transactions..."
                className="w-full rounded-xl border border-white/10 bg-[#080817] py-3 pl-10 pr-4 text-sm outline-none placeholder:text-gray-600 focus:border-purple-500 sm:w-60"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#080817] px-4 py-3 text-sm outline-none focus:border-purple-500"
            >
              <option value="All">All Statuses</option>
              <option value="Successful">Successful</option>
              <option value="Pending">Pending</option>
              <option value="Failed">Failed</option>
              <option value="Refunded">Refunded</option>
            </select>

            <select
              value={methodFilter}
              onChange={(e) => setMethodFilter(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#080817] px-4 py-3 text-sm outline-none focus:border-purple-500"
            >
              <option value="All">All Methods</option>
              <option value="Card">Card</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="USSD">USSD</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-white/[0.03] text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-6 py-4 font-medium">Transaction</th>
                <th className="px-6 py-4 font-medium">Customer</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">Method</th>
                <th className="px-6 py-4 font-medium">Amount</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 text-right font-medium">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/[0.06]">
              {filteredPayments.map((payment) => (
                <tr
                  key={payment.id}
                  className="transition hover:bg-white/[0.025]"
                >
                  <td className="px-6 py-5">
                    <p className="font-semibold text-purple-400">
                      {payment.id}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {payment.orderId}
                    </p>
                  </td>

                  <td className="px-6 py-5">
                    <p className="font-medium">{payment.customer}</p>
                    <p className="mt-1 text-xs text-gray-500">
                      {payment.email}
                    </p>
                  </td>

                  <td className="px-6 py-5 text-sm text-gray-400">
                    {payment.date}
                  </td>

                  <td className="px-6 py-5 text-sm text-gray-300">
                    {payment.method}
                  </td>

                  <td className="px-6 py-5 font-semibold">
                    {formatPrice(payment.amount)}
                  </td>

                  <td className="px-6 py-5">
                    <span
                      className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-medium ${statusStyles[payment.status]}`}
                    >
                      {payment.status}
                    </span>
                  </td>

                  <td className="px-6 py-5">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => setSelectedPayment(payment)}
                        title="View payment"
                        className="rounded-lg border border-white/10 p-2 text-gray-400 transition hover:border-purple-500/40 hover:text-purple-400"
                      >
                        <Eye size={17} />
                      </button>

                      <div className="relative">
                        <button
                          onClick={() =>
                            setMenuId(
                              menuId === payment.id ? null : payment.id
                            )
                          }
                          title="More actions"
                          className="rounded-lg border border-white/10 p-2 text-gray-400 hover:text-white"
                        >
                          <MoreHorizontal size={17} />
                        </button>

                        {menuId === payment.id && (
                          <div className="absolute right-0 top-11 z-20 w-44 rounded-xl border border-white/10 bg-[#191932] p-2 shadow-2xl">
                            {(
                              ["Successful", "Pending", "Failed", "Refunded"] as PaymentStatus[]
                            ).map((status) => (
                              <button
                                key={status}
                                onClick={() =>
                                  updateStatus(payment.id, status)
                                }
                                className="block w-full rounded-lg px-3 py-2 text-left text-sm text-gray-300 hover:bg-white/10 hover:text-white"
                              >
                                Mark {status}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredPayments.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-16 text-center text-gray-500"
                  >
                    <CreditCard
                      size={32}
                      className="mx-auto mb-3 opacity-40"
                    />
                    No transactions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-white/10 px-5 py-4 text-sm text-gray-500">
          Showing {filteredPayments.length} transaction(s)
        </div>
      </div>

      {/* Payment Details Modal */}
      {selectedPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/10 bg-[#101024]">
            <div className="flex items-center justify-between border-b border-white/10 p-5">
              <div>
                <h2 className="text-xl font-bold">Payment Details</h2>
                <p className="mt-1 text-sm text-purple-400">
                  {selectedPayment.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedPayment(null)}
                className="rounded-lg border border-white/10 p-2 text-gray-400 hover:text-white"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-6 p-5">
              <div className="rounded-xl border border-purple-500/20 bg-purple-500/5 p-5">
                <p className="text-sm text-gray-400">Payment Amount</p>
                <h3 className="mt-2 text-3xl font-bold">
                  {formatPrice(selectedPayment.amount)}
                </h3>

                <span
                  className={`mt-4 inline-block rounded-full border px-3 py-1.5 text-xs font-medium ${statusStyles[selectedPayment.status]}`}
                >
                  {selectedPayment.status}
                </span>
              </div>

              <div>
                <h3 className="mb-4 font-semibold">Customer Information</h3>
                <div className="space-y-3 text-sm text-gray-300">
                  <p className="flex items-center gap-3">
                    <User size={16} className="text-purple-400" />
                    {selectedPayment.customer}
                  </p>
                  <p className="flex items-center gap-3">
                    <Mail size={16} className="text-purple-400" />
                    {selectedPayment.email}
                  </p>
                  <p className="flex items-center gap-3">
                    <ShoppingBag size={16} className="text-purple-400" />
                    Order: {selectedPayment.orderId}
                  </p>
                  <p className="flex items-center gap-3">
                    <Calendar size={16} className="text-purple-400" />
                    {selectedPayment.date}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#080817] p-4">
                <h3 className="mb-4 font-semibold">Transaction Summary</h3>

                <div className="space-y-4 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-500">Payment Method</span>
                    <span>{selectedPayment.method}</span>
                  </div>

                  <div className="flex justify-between gap-4">
                    <span className="text-gray-500">Reference</span>
                    <span className="break-all text-right">
                      {selectedPayment.reference}
                    </span>
                  </div>

                  <div className="flex justify-between gap-4">
                    <span className="text-gray-500">Transaction Fee</span>
                    <span>{formatPrice(selectedPayment.fee)}</span>
                  </div>

                  <div className="flex justify-between gap-4 border-t border-white/10 pt-4">
                    <span className="font-semibold">Total Amount</span>
                    <span className="font-bold text-purple-400">
                      {formatPrice(selectedPayment.amount)}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Update Payment Status
                </label>

                <select
                  value={selectedPayment.status}
                  onChange={(e) =>
                    updateStatus(
                      selectedPayment.id,
                      e.target.value as PaymentStatus
                    )
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#080817] px-4 py-3 text-sm outline-none focus:border-purple-500"
                >
                  <option value="Successful">Successful</option>
                  <option value="Pending">Pending</option>
                  <option value="Failed">Failed</option>
                  <option value="Refunded">Refunded</option>
                </select>

                <p className="mt-2 text-xs text-gray-500">
                  Demo only: changing this status does not process a real
                  payment or refund.
                </p>
              </div>
            </div>

            <div className="flex justify-end border-t border-white/10 p-5">
              <button
                onClick={() => setSelectedPayment(null)}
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

export default Payments