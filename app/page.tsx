"use client";

import { useState } from "react";
import {
  Header,
  Footer,
  Introduction,
  TableOfContents,
  RecipeCard,
  RecipeModal,
  SocialSidebar,
} from "./components";
import { recipes, Recipe } from "./data/recipes";

export default function Home() {
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewDetails = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedRecipe(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <SocialSidebar />

      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:pl-24 max-w-7xl">
        <Introduction />
        <TableOfContents />

        <section id="recipes" className="space-y-8">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="text-orange-500">🍳</span> Our Recipes
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {recipes.map((recipe, index) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>
        </section>
      </main>

      <Footer />

      <RecipeModal
        recipe={selectedRecipe}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}
