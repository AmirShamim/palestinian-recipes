"use client";

import Image from "next/image";
import { Recipe } from "../data/recipes";

interface RecipeCardProps {
  recipe: Recipe;
  onViewDetails: (recipe: Recipe) => void;
}

export default function RecipeCard({ recipe, onViewDetails }: RecipeCardProps) {
  return (
    <article
      id={recipe.id}
      className="recipe-section glass-card p-6 md:p-8 animate-slide-up"
    >
      <h2 className="text-2xl md:text-3xl font-bold text-orange-500 mb-4">
        {recipe.name}
      </h2>

      <div className="relative w-full h-48 md:h-64 rounded-xl overflow-hidden mb-6">
        <Image
          src={recipe.image}
          alt={recipe.name}
          fill
          className="object-cover transition-transform duration-500 hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="text-xl font-semibold text-white/90 mb-3 flex items-center gap-2">
            <span className="text-orange-500">📝</span> Ingredients
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-white/70">
            {recipe.ingredients.slice(0, 6).map((ingredient, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-orange-500 mt-1">•</span>
                <span>{ingredient}</span>
              </li>
            ))}
            {recipe.ingredients.length > 6 && (
              <li className="text-orange-400 italic">
                +{recipe.ingredients.length - 6} more ingredients...
              </li>
            )}
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-white/90 mb-3 flex items-center gap-2">
            <span className="text-orange-500">👨‍🍳</span> Instructions
          </h3>
          <ol className="space-y-2 text-white/70">
            {recipe.instructions.slice(0, 3).map((instruction, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-orange-500/20 text-orange-500 text-sm flex items-center justify-center font-medium">
                  {index + 1}
                </span>
                <span className="line-clamp-2">{instruction}</span>
              </li>
            ))}
            {recipe.instructions.length > 3 && (
              <li className="text-orange-400 italic pl-9">
                +{recipe.instructions.length - 3} more steps...
              </li>
            )}
          </ol>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mt-6">
        <button
          onClick={() => onViewDetails(recipe)}
          className="btn-accent flex items-center gap-2"
        >
          <span>View Full Recipe</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </article>
  );
}
