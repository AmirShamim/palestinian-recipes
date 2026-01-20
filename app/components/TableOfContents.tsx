"use client";

import Link from "next/link";
import { recipes } from "../data/recipes";

export default function TableOfContents() {
  return (
    <nav className="glass-nav p-6 rounded-2xl mb-8">
      <h2 className="text-2xl font-semibold text-white mb-4 flex items-center gap-2">
        <span className="text-orange-500">📖</span> Table of Contents
      </h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
        {recipes.map((recipe) => (
          <li key={recipe.id}>
            <Link
              href={`#${recipe.id}`}
              className="nav-link block text-sm md:text-base hover:pl-2 transition-all"
            >
              {recipe.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
