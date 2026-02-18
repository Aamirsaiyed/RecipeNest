import React from 'react'
import { Link } from 'react-router-dom'
import RecipeCard from './RecipeCard'

const PopularRecipesSection = () => {
    const popularRecipes = [
        {
      id: 1,
      title: "Fresh Garden Salad",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop&auto=format",
      time: "10 mins",
      difficulty: "Easy",
      rating: 4.4,
      description: "Crisp and refreshing salad with seasonal vegetables."
    },
    {
      id: 2,
      title: "Chocolate Chip Cookies",
      image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop&auto=format",
      time: "45 mins",
      difficulty: "Easy",
      rating: 4.9,
      description: "Soft, chewy cookies that are perfect for any occasion."
    },
    {
      id: 3,
      title: "Grilled Salmon",
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop&auto=format",
      time: "20 mins",
      difficulty: "Medium",
      rating: 4.7,
      description: "Perfectly grilled salmon with herbs and lemon."
    }
    ]

    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-16">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold text-emerald-800 mb-4">
                            Popular Recipes
                        </h2>
                        <p className="text-xl text-emerald-600 leading-relaxed">
                            Discover what our community loves to cook most
                        </p>
                    </div>
                    <Link
                        to="/recipes"
                        className="mt-6 md:mt-0 inline-flex items-center text-orange-600 hover:text-orange-700 font-semibold text-lg transition-colors duration-300"
                    >
                        View All Recipes
                        <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {popularRecipes.map((recipe) => (
                        <RecipeCard key={recipe.id} recipe={recipe}/>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default PopularRecipesSection
