import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

import {
  ArrowLeft,
  DollarSign,
  Image as ImageIcon,
  Layers,
  Package,
  Plus,
  Upload,
  X,
} from "lucide-react";

import { toast } from "react-toastify";
import { createProduct, uploadProductImage } from "../../utility/api";

const categories = ["Round-Neck", "Polo", "Hoodie", "Tracksuit"] as const;

const sizeOptions = ["M", "L", "XL"];

const colorOptions = [
  { name: "Black", value: "#171717" },
  { name: "White", value: "#FFFFFF" },
  { name: "Blue", value: "#2563EB" },
  { name: "Red", value: "#DC2626" },
  { name: "Green", value: "#16A34A" },
  { name: "Beige", value: "#D6C4A1" },
];

const labelStyle = "mb-2 block text-sm font-medium text-gray-300";

const inputStyle =
  "w-full rounded-xl border border-white/10 bg-[#111126] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-purple-500";

type ProductCategory = (typeof categories)[number];

type ProductBadge = "Best Seller" | "New" | null;

type ProductPayload = {
  name: string;
  category: ProductCategory;
  basePrice: number;
  colors: string[];
  sizes: string[];
  images: string[];
  comingSoon: boolean;
  badge: ProductBadge;
  description: string;
};

const AddProduct = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<ProductCategory | "">("");
  const [badge, setBadge] = useState<ProductBadge>(null);

  const [images, setImages] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);

  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);

  const [comingSoon, setComingSoon] = useState(false);
  const [loading, setLoading] = useState(false);

  // Create image previews and clean them up when images change.
  useEffect(() => {
    const urls = images.map((file) => URL.createObjectURL(file));

    setPreviewUrls(urls);

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [images]);

  // Select product images.
  const handleImages = (event: ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;

    if (!files) return;

    const selectedFiles = Array.from(files);

    const validFiles = selectedFiles.filter((file) =>
      ["image/png", "image/jpeg", "image/webp"].includes(file.type),
    );

    if (validFiles.length !== selectedFiles.length) {
      toast.error("Only PNG, JPG, and WEBP images are allowed.");
    }

    if (validFiles.length > 0) {
      setImages((previous) => [...previous, ...validFiles]);
    }

    // Allow selecting the same image again.
    event.target.value = "";
  };

  // Remove a selected image.
  const removeImage = (index: number) => {
    setImages((previous) => previous.filter((_, i) => i !== index));
  };

  // Select or deselect product sizes.
  const toggleSize = (size: string) => {
    setSelectedSizes((previous) =>
      previous.includes(size)
        ? previous.filter((item) => item !== size)
        : [...previous, size],
    );
  };

  // Select or deselect product colours.
  const toggleColor = (colorName: string) => {
    setSelectedColors((previous) =>
      previous.includes(colorName)
        ? previous.filter((item) => item !== colorName)
        : [...previous, colorName],
    );
  };

  // Upload images and create the product.
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (loading) return;

    const numericPrice = Number(price);

    if (
      !name.trim() ||
      !price.trim() ||
      !Number.isFinite(numericPrice) ||
      numericPrice <= 0 ||
      !category ||
      !description.trim() ||
      selectedSizes.length === 0 ||
      selectedColors.length === 0 ||
      images.length === 0
    ) {
      toast.error("Please complete all required fields.");
      return;
    }

    try {
      setLoading(true);

      const uploadResponse = await uploadProductImage(images);

      const uploadedUrls = uploadResponse.images.map((image: any) =>
        typeof image === "string" ? image : image.url,
      );

      if (images.length === 0 || images.length > 5) {
        toast.error("Please select between 1 and 5 images.");
        return;
      }

      const invalidImage = images.find(
        (file) =>
          !file.type.startsWith("image/") || file.size > 5 * 1024 * 1024,
      );

      if (invalidImage) {
        toast.error("Each image must be an image file no larger than 5MB.");
        return;
      }

      // STEP 3: Prepare product data to match the backend Zod schema.
      const productData: ProductPayload = {
        name: name.trim(),
        category: category as ProductCategory,
        basePrice: Number(price),
        colors: selectedColors,
        sizes: selectedSizes,
        images: uploadedUrls,
        comingSoon,
        badge,
        description: description.trim(),
      };

      console.log("Product payload:", productData);

      // STEP 4: Send product data to your backend.
      const response = await createProduct(productData);

      console.log("Product created successfully:", response);

      toast.success("Product successfully created!");

      // STEP 5: Reset the form after successful creation.
      setName("");
      setPrice("");
      setDescription("");
      setCategory("");
      setBadge(null);
      setImages([]);
      setSelectedSizes([]);
      setSelectedColors([]);
      setComingSoon(false);
    } catch (error: unknown) {
      console.error("Add product error:", error);

      let message = "Failed to add product. Please try again.";

      if (typeof error === "object" && error !== null && "response" in error) {
        const axiosError = error as {
          response?: {
            data?: {
              message?: string;
              error?: string;
            };
          };
          message?: string;
        };

        message =
          axiosError.response?.data?.message ??
          axiosError.response?.data?.error ??
          axiosError.message ??
          message;

        console.log(
          "SERVER SAID:",
          JSON.stringify(axiosError.response?.data ?? "(no response)", null, 2),
        );
      } else if (error instanceof Error) {
        message = error.message;
      }

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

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
              Back to Products
            </button>

            <h1 className="text-2xl font-bold sm:text-3xl">Add New Product</h1>

            <p className="mt-2 text-sm text-gray-500">
              Add a new clothing item to your store inventory.
            </p>
          </div>
        </div>

        <form
          id="add-product-form"
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-6 xl:grid-cols-3"
        >
          {/* Main Form */}
          <div className="space-y-6 xl:col-span-2">
            {/* Basic Information */}
            <section className="rounded-2xl border border-white/10 bg-[#0D0D20] p-5 sm:p-6">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-purple-500/10 p-3 text-purple-400">
                  <Package size={20} />
                </div>

                <div>
                  <h2 className="font-semibold">Basic Information</h2>
                  <p className="text-xs text-gray-500">
                    Product name and description
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <label className={labelStyle}>Product Name *</label>

                  <input
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="e.g. Premium Oversized Cotton T-Shirt"
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className={labelStyle}>Product Description *</label>

                  <textarea
                    required
                    rows={5}
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    placeholder="Describe the product, material, fit, and other details..."
                    className={`${inputStyle} resize-none`}
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelStyle}>Category *</label>

                    <select
                      required
                      value={category}
                      onChange={(event) =>
                        setCategory(event.target.value as ProductCategory | "")
                      }
                      className={inputStyle}
                    >
                      <option value="">Select category</option>

                      {categories.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className={labelStyle}>Badge</label>

                    <select
                      value={badge ?? ""}
                      onChange={(event) => {
                        const value = event.target.value;

                        setBadge(
                          value === ""
                            ? null
                            : (value as "Best Seller" | "New"),
                        );
                      }}
                      className={inputStyle}
                    >
                      <option value="">No Badge</option>
                      <option value="Best Seller">Best Seller</option>
                      <option value="New">New</option>
                    </select>
                  </div>
                </div>
              </div>
            </section>

            {/* Product Images */}
            <section className="rounded-2xl border border-white/10 bg-[#0D0D20] p-5 sm:p-6">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
                  <ImageIcon size={20} />
                </div>

                <div>
                  <h2 className="font-semibold">Product Images</h2>
                  <p className="text-xs text-gray-500">Upload product photos</p>
                </div>
              </div>

              <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-purple-500/40 bg-purple-500/5 px-5 py-10 text-center transition hover:bg-purple-500/10">
                <div className="mb-3 rounded-full bg-purple-500/15 p-4 text-purple-400">
                  <Upload size={25} />
                </div>

                <p className="text-sm font-medium">
                  Click to upload or drag and drop
                </p>

                <p className="mt-2 text-xs text-gray-500">PNG, JPG or WEBP</p>

                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  multiple
                  className="hidden"
                  onChange={handleImages}
                />
              </label>

              {images.length > 0 && (
                <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {images.map((file, index) => (
                    <div
                      key={`${file.name}-${index}`}
                      className="group relative overflow-hidden rounded-xl border border-white/10"
                    >
                      <img
                        src={previewUrls[index]}
                        alt={file.name}
                        className="h-32 w-full object-cover"
                      />

                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        aria-label={`Remove ${file.name}`}
                        className="absolute right-2 top-2 rounded-lg bg-black/70 p-2 text-white transition hover:bg-red-600"
                      >
                        <X size={15} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Pricing */}
            <section className="rounded-2xl border border-white/10 bg-[#0D0D20] p-5 sm:p-6">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-green-500/10 p-3 text-green-400">
                  <DollarSign size={20} />
                </div>

                <div>
                  <h2 className="font-semibold">Pricing</h2>
                  <p className="text-xs text-gray-500">
                    Set your product selling price
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelStyle}>Regular Price (₦) *</label>

                  <input
                    required
                    min="1"
                    type="number"
                    value={price}
                    onChange={(event) => setPrice(event.target.value)}
                    placeholder="25000"
                    className={inputStyle}
                  />
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#171326] p-4">
                  <input
                    type="checkbox"
                    checked={comingSoon}
                    onChange={(event) => setComingSoon(event.target.checked)}
                    className="mt-1 h-4 w-4 accent-purple-500"
                  />

                  <div>
                    <p className="text-sm font-medium">Coming Soon</p>
                    <p className="mt-1 text-xs text-gray-500">
                      Mark this product as coming soon.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Product Variants */}
            <section className="rounded-2xl border border-white/10 bg-[#0D0D20] p-5 sm:p-6">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-pink-500/10 p-3 text-pink-400">
                  <Layers size={20} />
                </div>

                <div>
                  <h2 className="font-semibold">Product Variants</h2>
                  <p className="text-xs text-gray-500">
                    Choose available sizes and colours
                  </p>
                </div>
              </div>

              <div className="mb-6">
                <label className={labelStyle}>Available Sizes *</label>

                <div className="flex flex-wrap gap-3">
                  {sizeOptions.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => toggleSize(size)}
                      className={`rounded-lg border px-5 py-3 text-sm font-medium transition ${
                        selectedSizes.includes(size)
                          ? "border-purple-500 bg-purple-500/20 text-purple-300"
                          : "border-white/10 text-gray-400 hover:border-white/30"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className={labelStyle}>Available Colours *</label>

                <div className="flex flex-wrap gap-4">
                  {colorOptions.map((color) => (
                    <button
                      key={color.name}
                      type="button"
                      title={color.name}
                      onClick={() => toggleColor(color.name)}
                      className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition ${
                        selectedColors.includes(color.name)
                          ? "border-purple-500 bg-purple-500/10 text-white"
                          : "border-white/10 text-gray-400"
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-white/20"
                        style={{ backgroundColor: color.value }}
                      />

                      {color.name}
                    </button>
                  ))}
                </div>
              </div>
            </section>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Product Summary */}
            <section className="rounded-2xl border border-purple-500/20 bg-purple-500/5 p-5">
              <h2 className="mb-4 font-semibold">Product Summary</h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-gray-500">Product name</span>

                  <span className="max-w-[55%] truncate text-right text-gray-300">
                    {name || "Not added"}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Category</span>

                  <span className="text-gray-300">
                    {category || "Not selected"}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Regular price</span>

                  <span className="text-gray-300">
                    {price ? `₦${Number(price).toLocaleString()}` : "—"}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Images</span>

                  <span className="text-gray-300">
                    {images.length} selected
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Sizes</span>

                  <span className="text-gray-300">
                    {selectedSizes.length ? selectedSizes.join(", ") : "—"}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Colours</span>

                  <span className="text-gray-300">
                    {selectedColors.length ? selectedColors.join(", ") : "—"}
                  </span>
                </div>
              </div>
            </section>

            {/* Submit Button */}
            <button
              type="submit"
              form="add-product-form"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-4 text-sm font-semibold transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus size={18} />

              {loading ? "Adding Product..." : "Add Product to Store"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
