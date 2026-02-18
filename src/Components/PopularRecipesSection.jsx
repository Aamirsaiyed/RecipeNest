import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import RecipeCard from './RecipeCard'
import { recipeContext } from '../Context/RecipeContext'

const PopularRecipesSection = () => {
    const { recipes, loading, error } = useContext(recipeContext)

    // Show first 3 recipes for the home page
    const popularRecipes = recipes.slice(0, 3)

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

                {loading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="w-12 h-12 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
                    </div>
                ) : error ? (
                    <div className="text-center py-12">
                        <p className="text-red-600 mb-4">Failed to load popular recipes</p>
                        <Link to="/recipes" className="text-emerald-600 hover:text-emerald-700">
                            Browse All Recipes
                        </Link>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-3 gap-8">
                        {popularRecipes.map((recipe) => (
                            <RecipeCard key={recipe.id} recipe={recipe} />
                        ))}
                    </div>
                )}
            </div>
        </section>
    )
}

export default PopularRecipesSection
