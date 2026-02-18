import React, { useState, useEffect } from 'react'
import Footer from '../Components/Footer'
import { useContext } from 'react'
import { recipeContext } from '../Context/RecipeContext'
import RecipeCard from '../Components/RecipeCard'

const Recipes = () => {
    const { recipes, loading, error, filterRecipesByCategory, searchRecipes } = useContext(recipeContext)
    const [activeFilter, setActiveFilter] = useState('All')
    const [searchTerm, setSearchTerm] = useState('')
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('')

    // Debounce search term
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearchTerm(searchTerm)
        }, 300) // 300ms delay

        return () => clearTimeout(timer)
    }, [searchTerm])

    // Auto-search when debounced term changes
    useEffect(() => {
        if (debouncedSearchTerm.trim()) {
            setActiveFilter('Search')
            searchRecipes(debouncedSearchTerm)
        } else if (activeFilter === 'Search') {
            // If search was cleared, go back to All recipes
            setActiveFilter('All')
            filterRecipesByCategory(null)
        }
    }, [debouncedSearchTerm])

    const handleFilterClick = async (category) => {
        setActiveFilter(category)
        setSearchTerm('') // Clear search when filtering
        await filterRecipesByCategory(category === 'All' ? null : category)
    }

    const handleSearch = async (e) => {
        e.preventDefault()
        if (searchTerm.trim()) {
            setActiveFilter('Search')
            await searchRecipes(searchTerm)
        }
    }

    const handleSearchInputChange = (e) => {
        setSearchTerm(e.target.value)
    }

    const filterOptions = [
        'All',
        'Chicken',
        'Beef',
        'Seafood',
        'Dessert',
        'Vegetarian',
        'Breakfast',
        'Side'
    ]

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

                    {/* Search Section */}
                    <div className="mb-8 max-w-2xl mx-auto">
                        <form onSubmit={handleSearch} className="relative">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search for recipes..."
                                    value={searchTerm}
                                    onChange={handleSearchInputChange}
                                    className="w-full px-6 py-4 text-lg border-2 border-emerald-200 rounded-full focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all duration-300 pr-14"
                                />
                                <button
                                    type="submit"
                                    disabled={!searchTerm.trim()}
                                    className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-300 text-white p-2 rounded-full transition-colors duration-300 disabled:cursor-not-allowed"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Filter Section */}
                    <div className="mb-12 flex flex-wrap gap-4 justify-center">
                        {filterOptions.map((filter) => (
                            <button
                                key={filter}
                                onClick={() => handleFilterClick(filter)}
                                className={`px-6 py-2 rounded-full transition-colors ${activeFilter === filter
                                    ? 'bg-emerald-600 text-white'
                                    : 'bg-white text-emerald-600 border-2 border-emerald-600 hover:bg-emerald-50'
                                    }`}
                            >
                                {filter}
                            </button>
                        ))}
                        {activeFilter === 'Search' && searchTerm && (
                            <div className="px-6 py-2 bg-orange-100 text-orange-800 rounded-full border-2 border-orange-200">
                                Search: "{searchTerm}"
                                <button
                                    onClick={() => {
                                        setSearchTerm('')
                                        setActiveFilter('All')
                                        filterRecipesByCategory(null)
                                    }}
                                    className="ml-2 text-orange-600 hover:text-orange-800"
                                >
                                    ✕
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Error State */}
                    {error && (
                        <div className="text-center mb-12">
                            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg max-w-md mx-auto">
                                <p className="font-medium">⚠️ {error}</p>
                                <button
                                    onClick={() => handleFilterClick('All')}
                                    className="mt-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                                >
                                    Try Again
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Loading State */}
                    {loading && (
                        <div className="text-center mb-12">
                            <div className="flex items-center justify-center space-x-2">
                                <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
                                <p className="text-emerald-600 font-medium">Loading delicious recipes...</p>
                            </div>
                        </div>
                    )}

                    {/* Recipe Grid */}
                    {!loading && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {recipes.length > 0 ? (
                                recipes.map((recipe) => (
                                    <RecipeCard key={recipe.id} recipe={recipe} />
                                ))
                            ) : (
                                !error && (
                                    <div className="col-span-full text-center py-12">
                                        <div className="w-24 h-24 mx-auto mb-6 bg-emerald-100 rounded-full flex items-center justify-center">
                                            <svg className="w-12 h-12 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.006-5.5-2.5" />
                                            </svg>
                                        </div>
                                        <h3 className="text-xl font-semibold text-emerald-800 mb-2">No recipes found</h3>
                                        <p className="text-emerald-600 mb-4">
                                            {activeFilter === 'Search' && searchTerm
                                                ? `No recipes found for "${searchTerm}". Try searching for something else.`
                                                : `No recipes found in "${activeFilter}" category. Try a different filter.`
                                            }
                                        </p>
                                        <button
                                            onClick={() => {
                                                if (activeFilter === 'Search') {
                                                    setSearchTerm('')
                                                }
                                                handleFilterClick('All')
                                            }}
                                            className="bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition-colors"
                                        >
                                            Show All Recipes
                                        </button>
                                    </div>
                                )
                            )}
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </>
    )
}

export default Recipes