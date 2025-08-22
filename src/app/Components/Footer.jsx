"use client";

import React from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";

const Footer = () => {
  const { data: session } = useSession();

  const links = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "Login", href: "/login" },
  ];

  // ✅ যদি লগইন থাকে, Add Product লিঙ্ক যোগ করব
  if (session) {
    links.push({ name: "Add Product", href: "/dashboard/add-product" });
  }

  return (
    <footer className="bg-gray-900 text-gray-300 pt-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          {/* Logo */}
          <div className="mb-6 md:mb-0">
            <h1 className="text-2xl font-bold text-white">O.Grocery</h1>
            <p className="text-gray-400 max-w-xs mt-1">
              Building modern, responsive websites with Next.js & Tailwind CSS.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col md:flex-row md:space-x-6 space-y-2 md:space-y-0">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="hover:text-blue-400 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-gray-700 pt-6">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} O.Grocery. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a
              href="https://github.com"
              target="_blank"
              className="hover:text-blue-400 transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              className="hover:text-blue-400 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              className="hover:text-blue-400 transition-colors"
            >
              Twitter
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
