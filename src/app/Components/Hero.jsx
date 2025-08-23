"use client";
import React from "react";
import { useRouter } from "next/navigation";

const Hero = () => {
  const router = useRouter();

  const goToProducts = () => {
    router.push("/products");
  };

  return (
    <section className="bg-[var(--background)] dark:bg-[var(--color-bg)] rounded-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-10 py-20">
          
          {/* Left Text Section */}
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-[var(--foreground)] dark:text-[var(--color-text)] leading-tight mb-6">
              FreshMart Grocery
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-700 dark:text-gray-300 mb-8 max-w-2xl">
              Experience freshness like never before. From farm-fresh fruits and vegetables to 
              all your daily essentials — delivered to your doorstep quickly, safely, and affordably.
            </p>
            <p className="text-md sm:text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl">
              Trusted by thousands of families every day. Enjoy exclusive discounts, quick delivery,
              and a seamless shopping experience at your fingertips.
            </p>
            <div className="flex justify-center lg:justify-start gap-5">
              <button
                onClick={goToProducts}
                className="bg-[var(--color-primary)] hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition shadow-md"
              >
                Shop Now
              </button>
              <button
                onClick={goToProducts}
                className="border-2 border-[var(--color-accent)] text-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-white px-8 py-4 rounded-xl font-semibold text-lg transition shadow-md"
              >
                Learn More
              </button>
            </div>
          </div>

          {/* Right Image Section */}
          <div className="w-full lg:w-1/2">
            <img
              src="https://i.ibb.co/hF2RFvL2/photo-1604719312566-8912e9227c6a-fm-jpg-q-60-w-3000-ixlib-rb-4-1.jpg"
              alt="Grocery Shop Hero"
              className="w-full h-auto rounded-2xl shadow-2xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
