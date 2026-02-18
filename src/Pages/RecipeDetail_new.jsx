import React, { useContext, useState, useEffect } from 'react'
import { recipeContext } from '../Context/RecipeContext'
import { useParams, useNavigate, Link } from 'react-router-dom'
import Footer from '../Components/Footer'

const RecipeDetail = () => {
    const { recipes, getDifficultyColor, getRecipeDetails } = useContext(recipeContext)
    const params = useParams()
    const navigate = useNavigate()
    const [recipe, setRecipe] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchRecipeDetails = async () => {
            try {
                setLoading(true)
                setError(null)

                // First try to find in current recipes list
                const existingRecipe = recipes.find((r) => r.id === params.id || r.id === parseInt(params.id))

                if (existingRecipe) {
                    setRecipe(existingRecipe)
                } else {
                    // If not found, fetch from API
                    const apiRecipe = await getRecipeDetails(params.id)
                    setRecipe(apiRecipe)
                }
            } catch (err) {
                console.error('Error fetching recipe details:', err)
                setError('Failed to load recipe details')
            } finally {
                setLoading(false)
            }
        }

        fetchRecipeDetails()
    }, [params.id, recipes, getRecipeDetails])

    if (loading) {
        return (
            <>
                <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-cream-100 flex items-center justify-center">
                    <div className="text-center">
                        <div className="w-16 h-16 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                        <h2 className="text-2xl font-semibold text-emerald-800 mb-2">Loading Recipe...</h2>
                        <p className="text-emerald-600">Please wait while we fetch the delicious details</p>
                    </div>
                </div>
                <Footer />
            </>
        )
    }

    if (error || !recipe) {
        return (
            <>
                <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-cream-100 flex items-center justify-center">
                    <div className="text-center">
                        <div className="w-24 h-24 mx-auto mb-6 bg-red-100 rounded-full flex items-center justify-center">
                            <svg className="w-12 h-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                            </svg>
                        </div>
                        <h1 className="text-3xl font-bold text-emerald-800 mb-4">Recipe Not Found</h1>
                        <p className="text-emerald-600 mb-8">{error || "The recipe you're looking for doesn't exist or may have been removed."}</p>
                        <Link
                            to="/recipes"
                            className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white px-6 py-3 rounded-lg hover:from-emerald-700 hover:to-emerald-800 transition-all duration-300 transform hover:scale-105"
                        >
                            Back to Recipes
                        </Link>
                    </div>
                </div>
                <Footer />
            </>
        )
    }

    return (
        <>
            <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-cream-100">
                {/* Header with Back Button */}
                <div className="bg-white shadow-sm">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                        <Link
                            to="/recipes"
                            className="inline-flex items-center text-emerald-600 hover:text-emerald-800 transition-colors duration-300"
                        >
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Back to Recipes
                        </Link>
                    </div>
                </div>

                {/* Main Content */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                        {/* Recipe Header */}
                        <div className="relative h-64 sm:h-80 lg:h-96">
                            <img
                                src={recipe.image}
                                alt={recipe.title}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                            <div className="absolute bottom-6 left-6 right-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                                            {recipe.title}
                                        </h1>
                                        <div className="flex items-center space-x-4 text-white/90">
                                            <span className="flex items-center">
                                                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z" />
                                                    <path d="M13 7h-2v5.414l3.293 3.293 1.414-1.414L13 11.586z" />
                                                </svg>
                                                {recipe.time}
                                            </span>
                                            <span className="flex items-center">
                                                <svg className="w-5 h-5 mr-2 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                                </svg>
                                                {recipe.rating}
                                            </span>
                                        </div>
                                    </div>
                                    <div className={`px-4 py-2 rounded-full text-sm font-medium ${getDifficultyColor(recipe.difficulty)}`}>
                                        {recipe.difficulty}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Recipe Content */}
                        <div className="p-8">
                            {/* Description */}
                            <div className="mb-8">
                                <h2 className="text-2xl font-bold text-emerald-800 mb-4">Description</h2>
                                <p className="text-lg text-emerald-700 leading-relaxed">
                                    {recipe.description}
                                </p>
                                {recipe.chef && (
                                    <p className="mt-4 text-emerald-600">
                                        <span className="font-semibold">Chef:</span> {recipe.chef}
                                    </p>
                                )}
                            </div>

                            {/* Two Column Layout */}
                            <div className="grid lg:grid-cols-2 gap-12">
                                {/* Ingredients */}
                                {recipe.ingredients && recipe.ingredients.length > 0 && (
                                    <div>
                                        <h2 className="text-2xl font-bold text-emerald-800 mb-6 flex items-center">
                                            <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                            </svg>
                                            Ingredients
                                        </h2>
                                        <ul className="space-y-3">
                                            {recipe.ingredients.map((ingredient, index) => (
                                                <li key={index} className="flex items-center bg-emerald-50 rounded-lg p-4 hover:bg-emerald-100 transition-colors">
                                                    <div className="w-6 h-6 bg-emerald-200 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                                                        <span className="text-emerald-700 text-sm font-semibold">{index + 1}</span>
                                                    </div>
                                                    <span className="text-emerald-700">
                                                        {ingredient.amount && <span className="font-medium">{ingredient.amount} </span>}
                                                        {ingredient.name || ingredient}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {/* Instructions */}
                                {recipe.instructions && recipe.instructions.length > 0 && (
                                    <div>
                                        <h2 className="text-2xl font-bold text-emerald-800 mb-6 flex items-center">
                                            <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                            </svg>
                                            Instructions
                                        </h2>
                                        <ol className="space-y-4">
                                            {recipe.instructions.map((instruction, index) => (
                                                <li key={index} className="flex bg-orange-50 rounded-lg p-4 hover:bg-orange-100 transition-colors">
                                                    <div className="w-8 h-8 bg-orange-200 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                                                        <span className="text-orange-700 font-bold">{index + 1}</span>
                                                    </div>
                                                    <p className="text-orange-700 leading-relaxed">
                                                        {instruction.step || instruction}
                                                    </p>
                                                </li>
                                            ))}
                                        </ol>
                                    </div>
                                )}
                            </div>

                            {/* Additional Info */}
                            <div className="mt-12 bg-gradient-to-r from-emerald-50 to-orange-50 rounded-2xl p-6">
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                                    <div>
                                        <div className="text-2xl font-bold text-emerald-600">{recipe.category || 'Main Course'}</div>
                                        <div className="text-emerald-500">Category</div>
                                    </div>
                                    <div>
                                        <div className="text-2xl font-bold text-emerald-600">{recipe.difficulty || 'Medium'}</div>
                                        <div className="text-emerald-500">Difficulty</div>
                                    </div>
                                    <div>
                                        <div className="text-2xl font-bold text-emerald-600">{recipe.time || 'N/A'}</div>
                                        <div className="text-emerald-500">Cook Time</div>
                                    </div>
                                    <div>
                                        <div className="text-2xl font-bold text-emerald-600">{recipe.rating || 'N/A'}</div>
                                        <div className="text-emerald-500">Rating</div>
                                    </div>
                                </div>
                            </div>

                            {/* Additional Links */}
                            {(recipe.youtubeUrl || recipe.sourceUrl) && (
                                <div className="mt-8 flex flex-wrap gap-4">
                                    {recipe.youtubeUrl && (
                                        <a
                                            href={recipe.youtubeUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors flex items-center"
                                        >
                                            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M23.5 6.2c-.3-1.1-1.1-2-2.2-2.3C19.4 3.5 12 3.5 12 3.5s-7.4 0-9.3.4c-1.1.3-1.9 1.2-2.2 2.3C.1 8.1.1 12 .1 12s0 3.9.4 5.8c.3 1.1 1.1 2 2.2 2.3 1.9.4 9.3.4 9.3.4s7.4 0 9.3-.4c1.1-.3 1.9-1.2 2.2-2.3.4-1.9.4-5.8.4-5.8s0-3.9-.4-5.8zM9.5 15.6V8.4l6.2 3.6-6.2 3.6z" />
                                            </svg>
                                            Watch Video
                                        </a>
                                    )}
                                    {recipe.sourceUrl && (
                                        <a
                                            href={recipe.sourceUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 transition-colors flex items-center"
                                        >
                                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                            </svg>
                                            View Source
                                        </a>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default RecipeDetail
