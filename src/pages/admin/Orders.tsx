import { useCallback, useEffect, useState } from "react";
import {
  Search,
  Eye,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Package,
  X,
  RefreshCw,
} from "lucide-react";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import {
  deleteOrder,
  getSingleOrderDetails,
  listOrders,
  updateOrderFulfillmentStatus,
  type FulfillmentStatus,
} from "../../utility/api";



// Change this type to match your Redux RootState.
interface RootState {
  auth: {
    user: {
      role: string;
    } | null;
  };
}

interface Order {
  _id: string;
  orderNumber?: string;
  customer?: {
    name?: string;
    email?: string;
  };
  customerName?: string;
  email?: string;
  totalAmount?: number;
  total?: number;
  fulfillmentStatus?: FulfillmentStatus;
  createdAt?: string;
  items?: {
    name?: string;
    quantity?: number;
    price?: number;
  }[];
}

const statuses: FulfillmentStatus[] = [
  "note: Sent to print shop",
  "status: In Production",
];

const Orders = () => {
  const user = useSelector((state: RootState) => state.auth.user);
  const isSuperAdmin = user?.role?.toLowerCase() === "superadmin";

  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const [loading, setLoading] = useState(false);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);

      const response = await listOrders({
        page,
        limit: 10,
        ...(status ? { status } : {}),
        ...(search ? { search } : {}),
      });

      const data = response.data ?? response;

      setOrders(data.orders ?? []);
      setTotalPages(data.totalPages ?? 1);
    } catch (error: any) {
      console.error("Fetch orders error:", error);
      toast.error(error.response?.data?.message || "Failed to load orders");
    } finally {
      setLoading(false);
    }
  }, [page, status, search]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const handleViewOrder = async (id: string) => {
    try {
      setDetailsLoading(true);
      setSelectedOrder(null);

      const response = await getSingleOrderDetails(id);
      const data = response.data ?? response;

      setSelectedOrder(data.order ?? data);
    } catch (error: any) {
      console.error("Get order details error:", error);
      toast.error(
        error.response?.data?.message || "Failed to load order details",
      );
    } finally {
      setDetailsLoading(false);
    }
  };

  const handleUpdateStatus = async (
    id: string,
    newStatus: FulfillmentStatus,
  ) => {
    try {
      setUpdatingId(id);

      await updateOrderFulfillmentStatus(id, newStatus);

      setOrders((previous) =>
        previous.map((order) =>
          order._id === id
            ? { ...order, fulfillmentStatus: newStatus }
            : order,
        ),
      );

      setSelectedOrder((previous) =>
        previous?._id === id
          ? { ...previous, fulfillmentStatus: newStatus }
          : previous,
      );

      toast.success("Order status updated");
    } catch (error: any) {
      console.error("Update status error:", error);
      toast.error(
        error.response?.data?.message || "Failed to update order status",
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDeleteOrder = async (id: string) => {
    if (!isSuperAdmin) {
      toast.error("Only Super Admin can delete orders");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this order?")) {
      return;
    }

    try {
      setDeletingId(id);

      await deleteOrder(id);

      setOrders((previous) =>
        previous.filter((order) => order._id !== id),
      );

      if (selectedOrder?._id === id) {
        setSelectedOrder(null);
      }

      toast.success("Order deleted successfully");
    } catch (error: any) {
      console.error("Delete order error:", error);
      toast.error(error.response?.data?.message || "Failed to delete order");

      console.error("FETCH ORDERS ERROR:", error);

      console.log("ERROR MESSAGE:", error.message);
      console.log("ERROR RESPONSE:", error.response);
      console.log("ERROR DATA:", error.response?.data);
      console.log("ERROR STATUS:", error.response?.status);
      console.log("ERROR REQUEST:", error.request);
      console.log("ERROR CONFIG:", error.config);
    } finally {
      setDeletingId(null);
    }
  };

  const formatCurrency = (amount = 0) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(amount);

  const formatDate = (date?: string) =>
    date ? new Date(date).toLocaleDateString("en-NG") : "—";

  const getStatusStyle = (value?: string) => {
    switch (value) {
      case "Delivered":
        return "bg-green-500/10 text-green-400";
      case "Shipped":
        return "bg-blue-500/10 text-blue-400";
      case "Processing":
        return "bg-purple-500/10 text-purple-400";
      case "Cancelled":
        return "bg-red-500/10 text-red-400";
      default:
        return "bg-yellow-500/10 text-yellow-400";
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0b18] p-4 text-white md:p-8 w-full">
      {/* HEADER */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">Orders</h1>
          <p className="mt-1 text-sm text-gray-400">
            Manage and track your store orders.
          </p>
        </div>

        <button
          onClick={fetchOrders}
          disabled={loading}
          className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm hover:bg-white/10 disabled:opacity-50"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* FILTERS */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
          />
          <input
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            placeholder="Search orders..."
            className="w-full rounded-lg border border-white/10 bg-[#151528] py-3 pl-10 pr-4 text-sm outline-none focus:border-purple-500"
          />
        </div>

        <select
          value={status}
          onChange={(event) => {
            setStatus(event.target.value);
            setPage(1);
          }}
          className="rounded-lg border border-white/10 bg-[#151528] px-4 py-3 text-sm outline-none focus:border-purple-500"
        >
          <option value="">All statuses</option>
          {statuses.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {/* ORDERS TABLE */}
      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#111122]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-212.5 text-left">
            <thead className="border-b border-white/10 bg-white/3 text-xs uppercase text-gray-400">
              <tr>
                <th className="px-5 py-4">Order ID</th>
                <th className="px-5 py-4">Customer</th>
                <th className="px-5 py-4">Amount</th>
                <th className="px-5 py-4">Date</th>
                <th className="px-5 py-4">Fulfillment</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/5">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center text-gray-400">
                    Loading orders...
                  </td>
                </tr>
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center">
                    <Package className="mx-auto mb-3 text-gray-500" size={32} />
                    <p className="text-gray-400">No orders found.</p>
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order._id} className="text-sm hover:bg-white/2">
                    <td className="px-5 py-4 font-medium">
                      {order.orderNumber || order._id.slice(-8)}
                    </td>

                    <td className="px-5 py-4">
                      <p>
                        {order.customer?.name ||
                          order.customerName ||
                          "Customer"}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {order.customer?.email || order.email || ""}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      {formatCurrency(order.totalAmount ?? order.total)}
                    </td>

                    <td className="px-5 py-4 text-gray-400">
                      {formatDate(order.createdAt)}
                    </td>

                    <td className="px-5 py-4">
                      <select
                        value={order.fulfillmentStatus || "Pending"}
                        disabled={updatingId === order._id}
                        onChange={(event) =>
                          handleUpdateStatus(
                            order._id,
                            event.target.value as FulfillmentStatus,
                          )
                        }
                        className={`rounded-full px-3 py-1.5 text-xs outline-none ${getStatusStyle(
                          order.fulfillmentStatus,
                        )}`}
                      >
                        {statuses.map((item) => (
                          <option
                            key={item}
                            value={item}
                            className="bg-[#151528] text-white"
                          >
                            {item}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handleViewOrder(order._id)}
                          title="View order"
                          className="text-blue-400 hover:text-blue-300"
                        >
                          <Eye size={18} />
                        </button>

                        {isSuperAdmin && (
                          <button
                            onClick={() => handleDeleteOrder(order._id)}
                            disabled={deletingId === order._id}
                            title="Delete order"
                            className="text-red-400 hover:text-red-300 disabled:opacity-50"
                          >
                            <Trash2 size={18} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="flex items-center justify-between border-t border-white/10 px-5 py-4">
          <p className="text-xs text-gray-400">
            Page {page} of {totalPages}
          </p>

          <div className="flex gap-2">
            <button
              disabled={page <= 1 || loading}
              onClick={() => setPage((previous) => previous - 1)}
              className="rounded-lg border border-white/10 p-2 hover:bg-white/10 disabled:opacity-30"
            >
              <ChevronLeft size={18} />
            </button>

            <button
              disabled={page >= totalPages || loading}
              onClick={() => setPage((previous) => previous + 1)}
              className="rounded-lg border border-white/10 p-2 hover:bg-white/10 disabled:opacity-30"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* ORDER DETAILS MODAL */}
      {(selectedOrder || detailsLoading) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-white/10 bg-[#151528] p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold">Order Details</h2>
              <button
                onClick={() => setSelectedOrder(null)}
                className="text-gray-400 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            {detailsLoading ? (
              <p className="py-10 text-center text-gray-400">
                Loading order details...
              </p>
            ) : selectedOrder ? (
              <div className="space-y-5">
                <div>
                  <p className="text-xs text-gray-500">Order ID</p>
                  <p className="mt-1 font-medium">
                    {selectedOrder.orderNumber || selectedOrder._id}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Customer</p>
                  <p className="mt-1">
                    {selectedOrder.customer?.name ||
                      selectedOrder.customerName ||
                      "Customer"}
                  </p>
                  <p className="text-sm text-gray-400">
                    {selectedOrder.customer?.email || selectedOrder.email || ""}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Fulfillment Status</p>
                  <select
                    value={selectedOrder.fulfillmentStatus || "Pending"}
                    onChange={(event) =>
                      handleUpdateStatus(
                        selectedOrder._id,
                        event.target.value as FulfillmentStatus,
                      )
                    }
                    className="mt-2 rounded-lg border border-white/10 bg-[#0b0b18] px-3 py-2 text-sm"
                  >
                    {statuses.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <p className="mb-3 text-xs text-gray-500">Order Items</p>
                  {selectedOrder.items?.length ? (
                    <div className="space-y-3">
                      {selectedOrder.items.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between border-b border-white/5 pb-3"
                        >
                          <div>
                            <p>{item.name || "Product"}</p>
                            <p className="text-xs text-gray-500">
                              Quantity: {item.quantity ?? 1}
                            </p>
                          </div>
                          <p>{formatCurrency(item.price)}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-400">
                      No item details available.
                    </p>
                  )}
                </div>

                <div className="border-t border-white/10 pt-4">
                  <p className="text-sm text-gray-400">Total Amount</p>
                  <p className="mt-1 text-xl font-bold">
                    {formatCurrency(
                      selectedOrder.totalAmount ?? selectedOrder.total,
                    )}
                  </p>
                </div>

                {isSuperAdmin && (
                  <button
                    onClick={() => handleDeleteOrder(selectedOrder._id)}
                    disabled={deletingId === selectedOrder._id}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-red-500/10 py-3 text-sm font-medium text-red-400 hover:bg-red-500/20 disabled:opacity-50"
                  >
                    <Trash2 size={17} />
                    Delete Order
                  </button>
                )}
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;
