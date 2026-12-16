
import { useRef, useState } from "react";
import type { ChangeEvent } from "react";
import {
  Search,
  Plus,
  MoreHorizontal,
  Pencil,
  Trash2,
  Package,
  AlertTriangle,
  TrendingUp,
  ShoppingBag,
  X,
  ImagePlus,
  Upload,
} from "lucide-react";

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  sold: number;
  status: "Active" | "Draft" | "Out of Stock";
  image: string;
  sizes: string[];
  colors: string[];
}

const initialProducts: Product[] = [
  {
    id: "PRD-001",
    name: "Classic Oversized Hoodie",
    category: "Men's Clothing",
    price: 45000,
    stock: 42,
    sold: 248,
    status: "Active",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300",
    sizes: ["M", "L", "XL"],
    colors: ["Black", "Grey"],
  },
  {
    id: "PRD-002",
    name: "Women's Denim Jacket",
    category: "Women's Clothing",
    price: 38500,
    stock: 8,
    sold: 186,
    status: "Active",
    image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=300",
    sizes: ["S", "M", "L"],
    colors: ["Blue"],
  },
  {
    id: "PRD-003",
    name: "Premium Cotton T-Shirt",
    category: "Men's Clothing",
    price: 18000,
    stock: 65,
    sold: 164,
    status: "Active",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300",
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Black"],
  },
  {
    id: "PRD-004",
    name: "Casual Sneakers",
    category: "Footwear",
    price: 52000,
    stock: 0,
    sold: 132,
    status: "Out of Stock",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300",
    sizes: ["40", "41", "42", "43"],
    colors: ["Red"],
  },
  {
    id: "PRD-005",
    name: "Slim Fit Chinos",
    category: "Men's Clothing",
    price: 32000,
    stock: 24,
    sold: 98,
    status: "Active",
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=300",
    sizes: ["M", "L", "XL"],
    colors: ["Black", "Khaki"],
  },
  {
    id: "PRD-006",
    name: "Women's Summer Dress",
    category: "Women's Clothing",
    price: 42000,
    stock: 15,
    sold: 76,
    status: "Draft",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300",
    sizes: ["S", "M", "L"],
    colors: ["Pink", "White"],
  },
];

const formatPrice = (price: number) =>
  `₦${price.toLocaleString("en-NG")}`;

const Products = () => {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [status, setStatus] = useState("All Status");
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Holds the selected file. This can be sent to your backend later.
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  // Temporary browser preview shown in the modal and products table.
  const [imagePreview, setImagePreview] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    name: "",
    category: "Men's Clothing",
    price: "",
    stock: "",
    sizes: "S, M, L, XL",
    colors: "Black, White",
    image: "",
    status: "Active" as Product["status"],
  });

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.id.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All Categories" || product.category === category;

    const matchesStatus =
      status === "All Status" || product.status === status;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const totalProducts = products.length;
  const activeProducts = products.filter(
    (p) => p.status === "Active"
  ).length;
  const lowStock = products.filter(
    (p) => p.stock > 0 && p.stock <= 10
  ).length;
  const outOfStock = products.filter(
    (p) => p.stock === 0
  ).length;

  // Read and validate an image selected from the admin's computer.
  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      alert("Please select a JPG, PNG or WEBP image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must not exceed 5MB.");
      e.target.value = "";
      return;
    }

    const previewUrl = URL.createObjectURL(file);

    setSelectedImage(file);
    setImagePreview(previewUrl);
    setForm((prev) => ({ ...prev, image: previewUrl }));
  };

  // Remove the selected image from the form.
  const removeImage = () => {
    setSelectedImage(null);
    setImagePreview("");
    setForm((prev) => ({ ...prev, image: "" }));

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Close the modal without changing the products list.
  const closeModal = () => {
    setShowModal(false);
    setSelectedImage(null);
    setImagePreview("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const openAddModal = () => {
    setEditingProduct(null);
    setForm({
      name: "",
      category: "Men's Clothing",
      price: "",
      stock: "",
      sizes: "S, M, L, XL",
      colors: "Black, White",
      image: "",
      status: "Active",
    });
    setSelectedImage(null);
    setImagePreview("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    setShowModal(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setForm({
      name: product.name,
      category: product.category,
      price: String(product.price),
      stock: String(product.stock),
      sizes: product.sizes.join(", "),
      colors: product.colors.join(", "),
      image: product.image,
      status: product.status,
    });
    setSelectedImage(null);
    // Show the product's current image until a replacement is selected.
    setImagePreview(product.image);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    setActiveMenu(null);
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name.trim()) {
      alert("Please enter a product name.");
      return;
    }

    if (!Number.isFinite(Number(form.price)) || Number(form.price) <= 0) {
      alert("Please enter a valid product price.");
      return;
    }

    if (
      form.stock === "" ||
      !Number.isFinite(Number(form.stock)) ||
      Number(form.stock) < 0
    ) {
      alert("Please enter a valid stock quantity.");
      return;
    }

    // A new product needs an image. When editing, its existing image can remain.
    const productImage = imagePreview || (editingProduct?.image ?? "");

    if (!productImage) {
      alert("Please choose a product image.");
      return;
    }

    const newProduct: Product = {
      id: editingProduct?.id || `PRD-${Date.now()}`,
      name: form.name.trim(),
      category: form.category,
      price: Number(form.price),
      stock: Number(form.stock),
      sold: editingProduct?.sold ?? 0,
      status: Number(form.stock) === 0 ? "Out of Stock" : form.status,
      image: productImage,
      sizes: form.sizes.split(",").map((size) => size.trim()).filter(Boolean),
      colors: form.colors.split(",").map((color) => color.trim()).filter(Boolean),
    };

    if (editingProduct) {
      setProducts((prev) =>
        prev.map((product) =>
          product.id === editingProduct.id ? newProduct : product
        )
      );
    } else {
      setProducts((prev) => [newProduct, ...prev]);
    }

    setShowModal(false);
    setSelectedImage(null);
  };

  const deleteProduct = (id: string) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }
    setActiveMenu(null);
  };

  

  return (
    <div className=" flex justify-center items-center w-full ">

      <div className="space-y-7 text-white w-[90%]  ">

      {/* PAGE HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">
            Products
          </h1>
          <p className="mt-2 text-sm text-gray-400">
            Manage your clothing collection, prices, sizes and inventory.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-purple-600 to-blue-600 px-5 py-3 text-sm font-semibold transition hover:opacity-90"
        >
          <Plus size={18} />
          Add New Product
        </button>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Total Products",
            value: totalProducts,
            icon: Package,
            color: "text-purple-400",
            bg: "bg-purple-500/10",
          },
          {
            title: "Active Products",
            value: activeProducts,
            icon: ShoppingBag,
            color: "text-blue-400",
            bg: "bg-blue-500/10",
          },
          {
            title: "Low Stock",
            value: lowStock,
            icon: AlertTriangle,
            color: "text-orange-400",
            bg: "bg-orange-500/10",
          },
          {
            title: "Out of Stock",
            value: outOfStock,
            icon: TrendingUp,
            color: "text-red-400",
            bg: "bg-red-500/10",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-[#252541] bg-[#0D0D20] p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-400">{item.title}</p>
                <div className={`rounded-xl p-2.5 ${item.bg}`}>
                  <Icon size={20} className={item.color} />
                </div>
              </div>
              <h2 className="mt-5 text-3xl font-bold">{item.value}</h2>
            </div>
          );
        })}
      </div>

      {/* PRODUCT TABLE */}
      <div className="overflow-hidden rounded-2xl border border-[#252541] bg-[#0D0D20]">

        {/* FILTER BAR */}
        <div className="flex flex-col gap-4 border-b border-[#252541] p-5 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="text-lg font-semibold">All Products</h2>
            <p className="mt-1 text-xs text-gray-500">
              {filteredProducts.length} products found
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex items-center gap-2 rounded-xl border border-[#292943] bg-[#111123] px-4 py-2.5 sm:w-64">
              <Search size={17} className="text-gray-500" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-gray-500"
              />
            </div>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-xl border border-[#292943] bg-[#111123] px-4 py-2.5 text-sm text-gray-300 outline-none"
            >
              <option>All Categories</option>
              <option>Men's Clothing</option>
              <option>Women's Clothing</option>
              <option>Footwear</option>
            </select>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="rounded-xl border border-[#292943] bg-[#111123] px-4 py-2.5 text-sm text-gray-300 outline-none"
            >
              <option>All Status</option>
              <option>Active</option>
              <option>Draft</option>
              <option>Out of Stock</option>
            </select>
          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-225 text-left">
            <thead>
              <tr className="border-b border-[#252541] text-xs uppercase tracking-wider text-gray-500">
                <th className="px-5 py-4">Product</th>
                <th className="px-5 py-4">Category</th>
                <th className="px-5 py-4">Price</th>
                <th className="px-5 py-4">Stock</th>
                <th className="px-5 py-4">Sold</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((product) => (
                <tr
                  key={product.id}
                  className="border-b border-[#252541]/70 transition hover:bg-[#15152A]"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-14 w-14 rounded-xl object-cover"
                      />
                      <div>
                        <p className="max-w-50 text-sm font-medium text-white">
                          {product.name}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {product.id}
                        </p>
                        <p className="mt-1 text-[11px] text-gray-500">
                          {product.sizes.join(", ")}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-400">
                    {product.category}
                  </td>

                  <td className="px-5 py-4 text-sm font-semibold">
                    {formatPrice(product.price)}
                  </td>

                  <td className="px-5 py-4">
                    <span className={`text-sm font-medium ${
                      product.stock === 0
                        ? "text-red-400"
                        : product.stock <= 10
                        ? "text-orange-400"
                        : "text-green-400"
                    }`}>
                      {product.stock} units
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-400">
                    {product.sold}
                  </td>

                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                      product.status === "Active"
                        ? "bg-green-500/10 text-green-400"
                        : product.status === "Draft"
                        ? "bg-gray-500/10 text-gray-400"
                        : "bg-red-500/10 text-red-400"
                    }`}>
                      {product.status}
                    </span>
                  </td>

                  <td className="relative px-5 py-4">
                    <button
                      onClick={() =>
                        setActiveMenu(
                          activeMenu === product.id ? null : product.id
                        )
                      }
                      className="rounded-lg p-2 text-gray-400 hover:bg-[#252541] hover:text-white"
                    >
                      <MoreHorizontal size={19} />
                    </button>

                    {activeMenu === product.id && (
                      <div className="absolute right-8 top-12 z-20 w-40 rounded-xl border border-[#292943] bg-[#15152A] p-2 shadow-xl">
                        <button
                          onClick={() => openEditModal(product)}
                          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-300 hover:bg-[#252541]"
                        >
                          <Pencil size={15} />
                          Edit Product
                        </button>

                        <button
                          onClick={() => deleteProduct(product.id)}
                          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-400 hover:bg-red-500/10"
                        >
                          <Trash2 size={15} />
                          Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredProducts.length === 0 && (
            <div className="py-16 text-center">
              <Package size={35} className="mx-auto text-gray-600" />
              <p className="mt-3 text-sm text-gray-400">
                No products found.
              </p>
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-5">
          <p className="text-xs text-gray-500">
            Showing {filteredProducts.length} of {products.length} products
          </p>
          <p className="text-xs text-gray-500">
            Product inventory management
          </p>
        </div>
      </div>

      {/* ADD / EDIT PRODUCT MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-100 flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm">
          <div className="my-auto w-full max-w-2xl rounded-2xl border border-[#292943] bg-[#101020]">

            <div className="flex items-center justify-between border-b border-[#292943] p-5">
              <div>
                <h2 className="text-lg font-bold text-white">
                  {editingProduct ? "Edit Product" : "Add New Product"}
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Enter your clothing product information.
                </p>
              </div>

              <button
                onClick={closeModal}
                className="rounded-lg p-2 text-gray-400 hover:bg-[#252541] hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <div className="max-h-[70vh] space-y-5 overflow-y-auto p-5">

              {/* PRODUCT IMAGE UPLOAD */}
              <div>
                <label className="mb-3 block text-sm font-medium text-gray-300">
                  Product Image *
                </label>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  {/* IMAGE PREVIEW */}
                  <div className="flex h-36 w-36 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-dashed border-[#454565] bg-[#17172B]">
                    {imagePreview ? (
                      <img
                        src={imagePreview}
                        alt="Product preview"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="text-center">
                        <ImagePlus size={32} className="mx-auto text-gray-500" />
                        <p className="mt-2 text-xs text-gray-500">
                          No image selected
                        </p>
                      </div>
                    )}
                  </div>

                  {/* FILE UPLOAD */}
                  <div className="flex-1">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleImageChange}
                      className="hidden"
                    />

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="flex items-center gap-2 rounded-xl border border-purple-500/40 bg-purple-500/10 px-5 py-3 text-sm font-medium text-purple-300 transition hover:bg-purple-500/20"
                    >
                      <Upload size={18} />
                      {imagePreview ? "Change Image" : "Choose Image"}
                    </button>

                    <p className="mt-3 text-xs text-gray-500">
                      Select an image directly from your computer.
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      PNG, JPG or WEBP (Maximum 5MB)
                    </p>

                    {selectedImage && (
                      <div className="mt-3 flex items-center gap-2">
                        <p className="max-w-52 truncate text-xs text-green-400">
                          {selectedImage.name}
                        </p>
                        <button
                          type="button"
                          onClick={removeImage}
                          className="text-red-400 hover:text-red-300"
                          aria-label="Remove selected image"
                        >
                          <X size={15} />
                        </button>
                      </div>
                    )}

                    {imagePreview && !selectedImage && editingProduct && (
                      <button
                        type="button"
                        onClick={removeImage}
                        className="mt-3 text-xs text-red-400 hover:text-red-300"
                      >
                        Remove current image
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* PRODUCT NAME */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Product Name *
                </label>
                <input
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="e.g. Premium Oversized Hoodie"
                  className="w-full rounded-xl border border-[#292943] bg-[#17172B] px-4 py-3 text-sm text-white outline-none focus:border-purple-500"
                />
              </div>

              {/* CATEGORY AND PRICE */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#292943] bg-[#17172B] px-4 py-3 text-sm text-white outline-none"
                  >
                    <option>Men's Clothing</option>
                    <option>Women's Clothing</option>
                    <option>Footwear</option>
                    <option>Accessories</option>
                    <option>Unisex</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Price (₦) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={form.price}
                    onChange={(e) =>
                      setForm({ ...form, price: e.target.value })
                    }
                    placeholder="45000"
                    className="w-full rounded-xl border border-[#292943] bg-[#17172B] px-4 py-3 text-sm text-white outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              {/* STOCK */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Stock Quantity *
                </label>
                <input
                  type="number"
                  min="0"
                  value={form.stock}
                  onChange={(e) =>
                    setForm({ ...form, stock: e.target.value })
                  }
                  placeholder="Enter available quantity"
                  className="w-full rounded-xl border border-[#292943] bg-[#17172B] px-4 py-3 text-sm text-white outline-none focus:border-purple-500"
                />
              </div>

              {/* SIZES */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Available Sizes
                </label>
                <input
                  value={form.sizes}
                  onChange={(e) =>
                    setForm({ ...form, sizes: e.target.value })
                  }
                  placeholder="S, M, L, XL, XXL"
                  className="w-full rounded-xl border border-[#292943] bg-[#17172B] px-4 py-3 text-sm text-white outline-none focus:border-purple-500"
                />
                <p className="mt-1 text-xs text-gray-500">
                  Separate sizes with commas.
                </p>
              </div>

              {/* COLORS */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Available Colors
                </label>
                <input
                  value={form.colors}
                  onChange={(e) =>
                    setForm({ ...form, colors: e.target.value })
                  }
                  placeholder="Black, White, Blue"
                  className="w-full rounded-xl border border-[#292943] bg-[#17172B] px-4 py-3 text-sm text-white outline-none focus:border-purple-500"
                />
              </div>

              {/* STATUS */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Product Status
                </label>
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      status: e.target.value as Product["status"],
                    })
                  }
                  className="w-full rounded-xl border border-[#292943] bg-[#17172B] px-4 py-3 text-sm text-white outline-none"
                >
                  <option value="Active">Active</option>
                  <option value="Draft">Draft</option>
                </select>
              </div>
            </div>

            {/* MODAL FOOTER */}
            <div className="flex justify-end gap-3 border-t border-[#292943] p-5">
              <button
                onClick={closeModal}
                className="rounded-xl border border-[#292943] px-5 py-3 text-sm text-gray-300 hover:bg-[#252541]"
              >
                Cancel
              </button>

              <button
                onClick={handleSave}
                className="rounded-xl bg-linear-to-r from-purple-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
              >
                {editingProduct ? "Save Changes" : "Add Product"}
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
    </div>
    
  );
};

export default Products;
