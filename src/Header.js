import React from "react";

export default function Header() {
  return (
    <header className="bg-lime-700 text-blue-50 shadow-md sticky top-0 z-50">
      <div className="max-w-5xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo / Markenname */}
        <h1 className="text-2xl font-extrabold tracking-wide">
          Pfoten<span className="text-yellow-300">plus</span>
        </h1>

        {/* Navigation */}
        <nav className="flex gap-6">
          <a
            href="/"
            className="hover:text-yellow-300 transition-colors"
          >
            Home
          </a>
          <a
            href="/about"
            className="hover:text-yellow-300 transition-colors"
          >
            Über uns
          </a>
          <a
            href="/products"
            className="hover:text-yellow-300 transition-colors"
          >
            Produkte
          </a>
          <a
            href="/contact"
            className="hover:text-yellow-300 transition-colors"
          >
            Kontakt
          </a>
        </nav>
      </div>
    </header>
  );
}
