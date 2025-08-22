import React from "react";
import Link from "next/link";

const Footer = () => {
  const links = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "Login", href: "/login" },
    { name: "Add Product", href: "/dashboard/add-product" },
  ];

  return (
    <footer className="bg-[var(--color-primary)] text-[var(--color-text)] pt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top section: Logo + Links */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          {/* Logo */}
          <div className="mb-6 md:mb-0">
            <h1 className="text-2xl font-bold text-[var(--color-accent)]">O.Grocery</h1>
            <p className="text-[var(--color-text)]/70 max-w-xs mt-1">
              Building modern, responsive websites with Next.js & Tailwind CSS.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col md:flex-row md:space-x-6 space-y-2 md:space-y-0">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="hover:text-[var(--color-accent)] transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom section */}
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-[var(--color-text)]/20 pt-6">
          <p className="text-[var(--color-text)]/70 text-sm">
            © {new Date().getFullYear()} O.Grocery All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a
              href="https://github.com"
              target="_blank"
              className="hover:text-[var(--color-accent)] transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              className="hover:text-[var(--color-accent)] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              className="hover:text-[var(--color-accent)] transition-colors"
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
