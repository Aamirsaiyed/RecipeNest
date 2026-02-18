import React, { useContext } from 'react'
import { recipeContext } from '../Context/RecipeContext'
import RecipeCard from '../Components/RecipeCard'
import Footer from '../Components/Footer'
import { Link } from 'react-router-dom'

const Favorites = () => {
    const { favorites } = useContext(recipeContext)

    return (
        <>
            <main className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-cream-100 py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <h1 className="text-5xl font-bold text-emerald-800 mb-6">
                            Your Favorite Recipes
                        </h1>
                        <p className="text-xl text-emerald-600 leading-relaxed max-w-3xl mx-auto">
                            All the recipes you've fallen in love with, saved in one convenient place
                        </p>
                    </div>

                    {/* Favorites Grid */}
                    {favorites.length > 0 ? (
                        <>
                            <div className="mb-8">
                                <p className="text-emerald-700 text-lg">
                                    You have <span className="font-bold text-emerald-800">{favorites.length}</span> favorite recipe{favorites.length !== 1 ? 's' : ''}
                                </p>
                            </div>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {favorites.map((recipe) => (
                                    <div key={recipe.id} className="animate-fade-in">
                                        <RecipeCard recipe={recipe} />
                                    </div>
                                ))}
                            </div>
                        </>
                    ) : (
                        <div className="text-center py-20">
                            <div className="w-32 h-32 mx-auto mb-8 bg-emerald-100 rounded-full flex items-center justify-center">
                                <svg className="w-16 h-16 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                </svg>
                            </div>
                            <h2 className="text-3xl font-bold text-emerald-800 mb-4">No Favorites Yet</h2>
                            <p className="text-emerald-600 mb-8 max-w-md mx-auto">
                                Start exploring our recipe collection and click the heart icon on recipes you love to save them here.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    to="/recipes"
                                    className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white px-8 py-3 rounded-xl hover:from-emerald-700 hover:to-emerald-800 transition-all duration-300 transform hover:scale-105 font-semibold"
                                >
                                    Browse Recipes
                                </Link>
                                <Link
                                    to="/create"
                                    className="bg-gradient-to-r from-orange-500 to-amber-600 text-white px-8 py-3 rounded-xl hover:from-orange-600 hover:to-amber-700 transition-all duration-300 transform hover:scale-105 font-semibold"
                                >
                                    Create Recipe
                                </Link>
                            </div>
                        </div>
                    )}

                    {/* Call to Action */}
                    {favorites.length > 0 && (
                        <div className="text-center mt-16 bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-3xl p-12 text-white">
                            <h3 className="text-3xl font-bold mb-4">Keep Exploring!</h3>
                            <p className="text-xl mb-8 text-emerald-100">
                                Discover more amazing recipes to add to your favorites collection.
                            </p>
                            <Link
                                to="/recipes"
                                className="bg-white text-emerald-600 px-8 py-4 rounded-xl font-semibold hover:bg-emerald-50 transition-all duration-300 transform hover:scale-105 inline-block"
                            >
                                Find More Recipes
                            </Link>
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </>
    )
}

export default Favorites
