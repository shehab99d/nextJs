"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { data: session } = useSession();

  const links = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
  ];

  return (
    <nav className="bg-gray-800 text-white px-6 py-4 flex justify-between items-center">
      {/* Logo */}
      <Link href="/" className="text-xl font-bold">
        GroceryShop
      </Link>

      {/* Desktop Menu */}
      <div className="hidden md:flex space-x-6 items-center">
        {links.map((link) => (
          <Link key={link.name} href={link.href}>
            {link.name}
          </Link>
        ))}

        {/* ✅ Add Product only if logged in */}
        {session && (
          <Link href="/dashboard/add-product">Add Product</Link>
        )}

        {/* Auth Buttons */}
        {session ? (
          <>
            <span>Hello, {session.user?.name}</span>
            <button
              onClick={() => signOut()}
              className="bg-red-600 px-3 py-1 rounded hover:bg-red-700"
            >
              Logout
            </button>
          </>
        ) : (
          <button
            onClick={() => signIn("google")}
            className="bg-blue-600 px-3 py-1 rounded hover:bg-blue-700"
          >
            Login
          </button>
        )}
      </div>

      {/* Mobile Menu Toggle */}
      <button
        className="md:hidden"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        ☰
      </button>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-16 left-0 w-full bg-gray-700 flex flex-col items-center space-y-4 py-4 md:hidden">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}

          {/* ✅ Add Product only if logged in */}
          {session && (
            <Link
              href="/dashboard/add-product"
              onClick={() => setMobileMenuOpen(false)}
            >
              Add Product
            </Link>
          )}

          {/* Auth Buttons */}
          {session ? (
            <>
              <span>Hello, {session.user?.name}</span>
              <button
                onClick={() => {
                  signOut();
                  setMobileMenuOpen(false);
                }}
                className="bg-red-600 px-3 py-1 rounded hover:bg-red-700"
              >
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={() => {
                signIn("google");
                setMobileMenuOpen(false);
              }}
              className="bg-blue-600 px-3 py-1 rounded hover:bg-blue-700"
            >
              Login
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
