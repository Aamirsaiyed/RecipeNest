import React from 'react'
import Footer from '../Components/Footer'
import { useContext } from 'react'
import { recipeContext } from '../Context/RecipeContext'
import RecipeCard from '../Components/RecipeCard'

const Recipes = () => {
    const { recipes } = useContext(recipeContext);


    return (
        <>
            <main className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-cream-100 py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <h1 className="text-5xl font-bold text-emerald-800 mb-6">
                            Our Recipe Collection
                        </h1>
                        <p className="text-xl text-emerald-600 leading-relaxed max-w-3xl mx-auto">
                            Discover a world of flavors with our carefully curated recipes. From quick weeknight dinners to special occasion treats, find your next culinary adventure here.
                        </p>
                    </div>

                    {/* Filter Section */}
                    <div className="mb-12 flex flex-wrap gap-4 justify-center">
                        <button className="bg-emerald-600 text-white px-6 py-2 rounded-full hover:bg-emerald-700 transition-colors">
                            All Recipes
                        </button>
                        <button className="bg-white text-emerald-600 border-2 border-emerald-600 px-6 py-2 rounded-full hover:bg-emerald-50 transition-colors">
                            Quick Meals
                        </button>
                        <button className="bg-white text-emerald-600 border-2 border-emerald-600 px-6 py-2 rounded-full hover:bg-emerald-50 transition-colors">
                            Healthy Options
                        </button>
                        <button className="bg-white text-emerald-600 border-2 border-emerald-600 px-6 py-2 rounded-full hover:bg-emerald-50 transition-colors">
                            Popular
                        </button>
                    </div>

                    {/* Recipe Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {recipes.length >  0 ? (
                            recipes.map((recipe) => (
                                <RecipeCard key={recipe.id} recipe={recipe} />
                            ))
                        ) : (
                            <p>No recipes found.</p>
                        )}
                    </div>

                    {/* Load More Section */}
                    <div className="text-center mt-16">
                        <button className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white px-8 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 shadow-lg">
                            Load More Recipes
                        </button>
                    </div>
                </div>
            </main>
        </>
    )
}

export default Recipes