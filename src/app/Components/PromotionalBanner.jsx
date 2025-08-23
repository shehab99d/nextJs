"use client";
import React from "react";

const banners = [
  {
    title: "Summer Sale",
    desc: "Up to 50% off on fresh groceries!",
    img: "https://i.postimg.cc/yNW3grhS/grocery-items-013.jpg", // এখানে তুমি img URL দিবে পরে
    link: "/products",
  },
  {
    title: "Buy 1 Get 1 Free",
    desc: "Exclusive offer on organic vegetables.",
    img: "https://i.postimg.cc/4dVdpCYn/blog-large-2020veg.jpg", 
    link: "/products",
  },
  {
    title: "Weekly Specials",
    desc: "Fresh fruits at unbelievable prices.",
    img: "https://i.postimg.cc/CKfLVyHJ/images.jpg", 
    link: "/products",
  },
];

const PromotionalBanner = () => {
  return (
    <section className="py-16 sm:py-20 bg-[var(--color-bg)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-[var(--color-primary)] mb-10 sm:mb-12">
          Special Offers
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {banners.map((banner, index) => (
            <a
              href={banner.link}
              key={index}
              className="relative bg-[var(--background)] rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-2"
            >
              {banner.img && (
                <img
                  src={banner.img}
                  alt={banner.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-30"
                />
              )}
              <div className="p-5 sm:p-6 flex flex-col justify-end h-56 sm:h-64 md:h-72 relative z-10">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[var(--color-primary)] mb-2">
                  {banner.title}
                </h3>
                <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400">
                  {banner.desc}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PromotionalBanner;
