"use client";
import React from "react";
import { FaShippingFast, FaLeaf, FaHeadset } from "react-icons/fa";

const FeaturesSection = () => {
  const features = [
    {
      icon: <FaShippingFast className="text-[var(--color-primary)] text-5xl mb-4" />,
      title: "Fast Delivery",
      desc: "Get your groceries delivered to your doorstep quickly and safely.",
    },
    {
      icon: <FaLeaf className="text-[var(--color-primary)] text-5xl mb-4" />,
      title: "Fresh Products",
      desc: "Only the freshest fruits, vegetables, and essentials from trusted suppliers.",
    },
    {
      icon: <FaHeadset className="text-[var(--color-primary)] text-5xl mb-4" />,
      title: "24/7 Support",
      desc: "Our support team is available round the clock for your convenience.",
    },
    {
      icon: <FaLeaf className="text-[var(--color-primary)] text-5xl mb-4" />,
      title: "Organic Choices",
      desc: "Choose from a wide range of organic and healthy products.",
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-[var(--color-bg)] rounded-xl text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-[var(--color-primary)] mb-10 sm:mb-12">
          Our Features
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-[var(--background)] rounded-2xl shadow-lg p-5 sm:p-6 flex flex-col items-center text-center transition transform hover:-translate-y-2 hover:shadow-2xl"
            >
              {feature.icon}
              <h3 className="text-lg sm:text-xl font-bold mb-2 text-[var(--foreground)]">
                {feature.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
