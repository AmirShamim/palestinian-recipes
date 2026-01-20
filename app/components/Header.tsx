"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="glass-header sticky top-0 z-50 py-4 px-6">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="flex justify-between items-center w-full md:w-auto">
          <Link href="/" className="group">
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white group-hover:text-orange-400 transition-colors">
              Palestinian <span className="text-orange-500">Flavors</span>
            </h1>
          </Link>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
        <p className="text-lg md:text-xl font-light text-white/80 mt-2 md:mt-0 hidden md:block">
          15 Famous Recipes Made with Love
        </p>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <nav className="md:hidden mt-4 pb-2 animate-fade-in">
          <div className="flex flex-col space-y-2">
            <Link href="#recipes" className="nav-link" onClick={() => setIsMenuOpen(false)}>
              Recipes
            </Link>
            <Link href="#about" className="nav-link" onClick={() => setIsMenuOpen(false)}>
              About
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
