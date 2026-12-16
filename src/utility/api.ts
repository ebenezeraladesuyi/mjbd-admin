import axios from "axios";

export type ProductBadge = "Best Seller" | "New" | null;

export type ProductCategory = "Round-Neck" | "Polo" | "Hoodie" | "Tracksuit";

export type OrderStatus =
  | "Pending"
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

export interface ListOrdersParams {
  page?: number;
  limit?: number;
  status?: OrderStatus | string;
}

const api = axios.create({
  baseURL: import.meta.env.VITE_APP_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach authentication token to protected requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// ADMIN LOGIN
export const login = async (email: string, password: string, role: string) => {
  const response = await api.post("/api/auth/login", {
    email,
    password,
    role,
  });

  console.log("Login response:", response.data);

  return response.data;
};

// CREATE SUB ADMIN
export const createAdmin = async (admin: {
  name: string;
  email: string;
  password: string;
  role: "admin";
}) => {
  const response = await api.post("/api/auth/createadmins", admin);

  return response.data;
};

// GET CURRENT LOGGED-IN ADMIN
export const getCurrentAdmin = async () => {
  const response = await api.get("/api/auth/me");
  return response.data;
};




export const uploadProductImage = async (files: File[]) => {
  const formData = new FormData();

  files.forEach((file) => {
    formData.append("files", file);
  });

  const response = await api.post(
    "/api/upload/upload-image",
    formData,
    {
      timeout: 90000,
    }
  );

  return response.data;
};



export const createProduct = async (productData: {
  name: string;
  category: ProductCategory;
  basePrice: number;
  colors: string[];
  sizes: string[];
  images: string[];
  comingSoon: boolean;
  badge: ProductBadge;
  description: string;
}) => {
  const response = await api.post("/api/products/create-product", productData);

  return response.data;
};

export const updateProduct = async (
  id: string,
  productData: {
    name: string;
    basePrice: string;
    category: string;
    image: string;
    description: string;
    badge: string;
    comingSoon: false;
  },
) => {
  const response = await api.put(
    `/api/products/${id}/update-product`,
    productData,
  );

  return response.data;
};

// DELETE PRODUCT API
export const deleteProduct = async (id: string) => {
  const response = await api.delete(`/api/products/${id}/delete-product`);

  return response.data;
};



export const listOrders = async (params: ListOrdersParams = {}) => {
  const response = await api.get("/api/orders/list-orders", {
    params: {
      page: params.page ?? 1,
      limit: params.limit ?? 10,
      ...(params.status && { status: params.status }),
     
    },
  });

  return response.data;
};

export const deleteOrder = async (id: string) => {
  const response = await api.delete(
    `/api/orders/${id}/delete-order`
  );

  return response.data;
};


export const getSingleOrderDetails = async (id: string) => {
  const response = await api.get(`/api/orders/${id}/get-order`);

  return response.data;
};

export type FulfillmentStatus =
  | "note: Sent to print shop"
  | "status: In Production";

export const updateOrderFulfillmentStatus = async (
  id: string,
  status: FulfillmentStatus
) => {
  const response = await api.patch(
    `/api/orders/${id}/update-order-status`,
    { status }
  );

  return response.data;
};
export default api;
