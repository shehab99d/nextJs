"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";

const ProductsPage = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
  fetch("/api/products")
    .then(res => res.json())
    .then(data => {
      console.log(data); // Debugging
      // যদি data.result থাকে:
      setProducts(data.result || data);
    })
    .catch(err => console.error("Fetch error:", err));
}, []);

  return (
    <div className="min-h-screen mx-auto bg-[var(--color-bg)] text-[var(--color-text)] px-4 py-10">
      <h1 className="text-4xl font-bold text-center text-[var(--color-primary)] mb-10">
        Our Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {products.map((product) => (
          <div
            key={product._id}
            className="bg-[var(--background)] text-[var(--foreground)] rounded-2xl shadow-lg p-5 flex flex-col"
          >
            <img
              src={product.image || "https://via.placeholder.com/300"}
              alt={product.name}
              className="w-full h-48 object-cover rounded-xl mb-4"
            />
            <h2 className="text-xl font-semibold">{product.name}</h2>
            <p className="text-sm text-gray-600 flex-grow">
              {product.description?.slice(0, 60)}...
            </p>
            <p className="text-lg font-bold text-[var(--color-secondary)] mt-3">
              ${product.price}
            </p>
            <Link
              href={`/products/${product._id}`}
              className="mt-4 inline-block text-center bg-[var(--color-primary)] text-white px-4 py-2 rounded-lg hover:bg-[var(--color-accent)] transition"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;
