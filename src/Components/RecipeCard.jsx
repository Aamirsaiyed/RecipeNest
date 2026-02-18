import React from 'react'
import { useContext } from 'react'
import { recipeContext } from '../Context/RecipeContext'
import { Link } from 'react-router-dom'



const RecipeCard = ({ recipe }) => {

    const { getDifficultyColor, toggleFavorite, isFavorite } = useContext(recipeContext);
    const isRecipeFavorite = isFavorite(recipe.id);

    const handleFavoriteClick = (e) => {
        e.preventDefault();
        toggleFavorite(recipe);
    };

    return (

        <div key={recipe.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group transform hover:scale-[1.02]">
            <div className="relative overflow-hidden">
                <img
                    src={recipe.image}
                    alt={recipe.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(recipe.difficulty)}`}>
                    {recipe.difficulty}
                </div>
                <button
                    onClick={handleFavoriteClick}
                    className={`absolute top-4 left-4 p-2 rounded-full transition-all duration-300 ${isRecipeFavorite
                            ? 'bg-red-500 text-white shadow-lg'
                            : 'bg-white/80 text-gray-600 hover:bg-white hover:text-red-500'
                        }`}
                    aria-label={isRecipeFavorite ? 'Remove from favorites' : 'Add to favorites'}
                >
                    <svg className="w-5 h-5" fill={isRecipeFavorite ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                </button>
            </div>

            <div className="p-6">
                <h3 className="text-xl font-bold text-emerald-800 mb-2 group-hover:text-emerald-600 transition-colors">
                    {recipe.title}
                </h3>
                <p className="text-emerald-600 mb-4">
                    {recipe.description}
                </p>

                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-emerald-500">
                        <span className="flex items-center">
                            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z" />
                                <path d="M13 7h-2v5.414l3.293 3.293 1.414-1.414L13 11.586z" />
                            </svg>
                            {recipe.time}
                        </span>
                        <span className="flex items-center">
                            <svg className="w-4 h-4 mr-1 text-yellow-500" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                            </svg>
                            {recipe.rating}
                        </span>
                    </div>

                    <Link to={`/recipes/details/${recipe.id}`} className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white px-4 py-2 rounded-lg hover:from-emerald-700 hover:to-emerald-800 transition-all duration-300 transform hover:scale-105">
                        View Recipe
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default RecipeCard
