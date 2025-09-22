"use client";

import "./globals.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Shop" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-gray-50">
        {/* Navbar */}
        <nav className="bg-white shadow-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">
            {/* Logo */}
            <div className="text-2xl font-bold text-emerald-700">
              PAIB<span className="text-emerald-500">Pharma</span>
            </div>

            {/* Links */}
            <div className="flex gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`transition ${
                    pathname === link.href
                      ? "text-emerald-700 font-semibold border-b-2 border-emerald-600"
                      : "text-gray-700 hover:text-emerald-600"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        {/* Page Content */}
        <main className="flex-1">{children}</main>

        {/* Footer */}
        <footer className="bg-white shadow-inner text-center text-gray-600 py-6 text-sm">
          © {new Date().getFullYear()} PAIB Pharma — All Rights Reserved
        </footer>
      </body>
    </html>
  );
}
