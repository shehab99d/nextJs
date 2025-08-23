"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";

const HomeProductsSection = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/api/products") // GET API call
      .then(res => res.json())
      .then(data => setProducts(data.result || data)) // handle {result: [...] } structure
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-[var(--color-primary)] mb-6 text-center">
        Featured Products
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.slice(0, 4).map(product => (
          <div
            key={product._id}
            className="bg-[var(--background)] text-[var(--foreground)] rounded-2xl shadow-lg p-4 flex flex-col"
          >
            <img
              src={product.image || "https://via.placeholder.com/300"}
              alt={product.name}
              className="w-full h-40 object-cover rounded-lg mb-3"
            />
            <h3 className="text-lg font-semibold">{product.name}</h3>
            <p className="text-sm text-gray-600 flex-grow">
              {product.description?.slice(0, 50)}...
            </p>
            <p className="text-lg font-bold text-[var(--color-secondary)] mt-2">
              ${product.price}
            </p>
            <Link
              href={`/products/${product._id}`}
              className="mt-3 text-center bg-[var(--color-primary)] text-white py-2 rounded-lg hover:bg-[var(--color-accent)] transition"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeProductsSection;
