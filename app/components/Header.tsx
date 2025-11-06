"use client";

import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Image
              src="https://johnstownclothing.com/images/JCE-logo.png"
              alt="Johnstown Clothing Exchange"
              width={200}
              height={80}
              priority
              className="h-16 w-auto"
            />
          </div>
          <nav className="hidden md:flex space-x-8">
            <a
              href="#services"
              className="text-gray-700 hover:text-red-600 font-medium transition-colors"
            >
              Services
            </a>
            <a
              href="#brands"
              className="text-gray-700 hover:text-red-600 font-medium transition-colors"
            >
              Brands
            </a>
            <a
              href="#contact"
              className="text-gray-700 hover:text-red-600 font-medium transition-colors"
            >
              Contact
            </a>
            <a
              href="catalog.html"
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
            >
              Browse Catalog
            </a>
          </nav>
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-gray-700 hover:text-red-600 p-2"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-md border-t">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <nav className="flex flex-col space-y-4">
              <a
                href="#services"
                className="text-gray-700 hover:text-red-600 font-medium transition-colors py-2"
                onClick={() => setMenuOpen(false)}
              >
                Services
              </a>
              <a
                href="#brands"
                className="text-gray-700 hover:text-red-600 font-medium transition-colors py-2"
                onClick={() => setMenuOpen(false)}
              >
                Brands
              </a>
              <a
                href="#contact"
                className="text-gray-700 hover:text-red-600 font-medium transition-colors py-2"
                onClick={() => setMenuOpen(false)}
              >
                Contact
              </a>
              <a
                href="catalog.html"
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors inline-block text-center"
                onClick={() => setMenuOpen(false)}
              >
                Browse Catalog
              </a>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
