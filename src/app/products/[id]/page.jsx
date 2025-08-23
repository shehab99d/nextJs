import React from "react";
import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import BackButton from "./BackButton"; // client component import

const ProductDetails = async ({ params }) => {
  const { id } = params;

  const client = await clientPromise;
  const db = client.db("groceryDB");
  const product = await db
    .collection("products")
    .findOne({ _id: new ObjectId(id) });

  if (!product) {
    return <p className="text-center text-2xl mt-10">Product not found</p>;
  }

  return (
    <div className="min-h-screen mx-auto bg-[var(--color-bg)] text-[var(--color-text)] px-4 py-10">
      <div className="max-w-4xl mx-auto bg-[var(--background)] rounded-3xl shadow-2xl p-8 flex flex-col md:flex-row gap-8">
        <img
          src={product.image || "https://via.placeholder.com/400"}
          alt={product.name}
          className="w-full md:w-1/2 h-auto rounded-2xl object-cover"
        />
        <div className="flex-1">
          <h1 className="text-4xl font-bold text-[var(--color-primary)] mb-4">
            {product.name}
          </h1>
          <p className="text-lg text-gray-600 mb-4">{product.description}</p>
          <p className="text-2xl font-bold text-[var(--color-secondary)] mb-6">
            ${product.price}
          </p>
          <BackButton /> {/* ✅ client component use */}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
