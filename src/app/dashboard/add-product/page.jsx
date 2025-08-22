"use client";
import React, { useState, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

const AddProductPage = () => {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
  });

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/"); 
    }
  }, [status, router]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/dashboard/add-product", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        toast.success("✅ Product added successfully!");
        setFormData({ name: "", price: "", description: "", image: "" });
      } else {
        toast.error("❌ Failed to add product!");
      }
    } catch (error) {
      console.error(error);
      toast.error("❌ Something went wrong!");
    }
  };

  if (status === "loading") return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="flex justify-center mx-auto items-center min-h-screen bg-[var(--color-bg)] px-4 py-10">
      <Toaster position="top-center" />
      <div className="bg-[var(--background)] w-full max-w-2xl rounded-3xl shadow-2xl p-10 md:p-12 mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-[var(--color-primary)]">
          Add a New Product
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-[var(--foreground)]">Product Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter product name"
              className="input border border-gray-600 p-3 input-bordered w-full rounded-lg focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)]"
              required
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-[var(--foreground)]">Price ($)</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="Enter price"
              className="input input-bordered w-full rounded-lg p-3 border border-gray-600 focus:ring-1 focus:ring-[var(--color-accent)]"
              required
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-[var(--foreground)]">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter product description"
              className="textarea textarea-bordered w-full rounded-lg border border-gray-600 p-2 focus:ring-1 focus:ring-[var(--color-accent)]"
              rows={5}
              required
            ></textarea>
          </div>

          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-[var(--foreground)]">Image URL</label>
            <input
              type="text"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="Enter image URL"
              className="input input-bordered w-full rounded-lg border border-gray-600 p-3 focus:ring-1 focus:ring-[var(--color-accent)]"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[var(--color-primary)] hover:bg-[var(--color-accent)] text-white font-semibold py-4 rounded-xl text-lg transition-all duration-300"
          >
            Add Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProductPage;
