import React, { useState, useEffect } from 'react'

const AdvancedFilters = ({ onFiltersChange, categories = [] }) => {
    const [filters, setFilters] = useState({
        category: '',
        difficulty: '',
        maxTime: '',
        rating: '',
        dietary: [],
        ingredients: ''
    })

    const [isExpanded, setIsExpanded] = useState(false)

    const difficultyLevels = ['Easy', 'Medium', 'Hard']
    const timeRanges = [
        { label: 'Under 15 mins', value: '15' },
        { label: 'Under 30 mins', value: '30' },
        { label: 'Under 60 mins', value: '60' },
        { label: '60+ mins', value: '999' }
    ]
    const ratingOptions = ['4.5+', '4.0+', '3.5+', '3.0+']
    const dietaryOptions = ['Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 'Keto', 'Low-Carb']

    useEffect(() => {
        onFiltersChange(filters)
    }, [filters, onFiltersChange])

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({
            ...prev,
            [key]: value
        }))
    }

    const handleDietaryChange = (dietary) => {
        setFilters(prev => ({
            ...prev,
            dietary: prev.dietary.includes(dietary)
                ? prev.dietary.filter(d => d !== dietary)
                : [...prev.dietary, dietary]
        }))
    }

    const clearFilters = () => {
        setFilters({
            category: '',
            difficulty: '',
            maxTime: '',
            rating: '',
            dietary: [],
            ingredients: ''
        })
    }

    const hasActiveFilters = Object.values(filters).some(value =>
        Array.isArray(value) ? value.length > 0 : value !== ''
    )

    return (
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Advanced Filters</h3>
                <div className="flex items-center space-x-3">
                    {hasActiveFilters && (
                        <button
                            onClick={clearFilters}
                            className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
                        >
                            Clear All
                        </button>
                    )}
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="text-emerald-600 hover:text-emerald-700 transition-colors"
                    >
                        <svg
                            className={`w-5 h-5 transform transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>
                </div>
            </div>

            {isExpanded && (
                <div className="space-y-6 animate-in slide-in-from-top-2 duration-200">
                    {/* Category Filter */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                        <select
                            value={filters.category}
                            onChange={(e) => handleFilterChange('category', e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        >
                            <option value="">All Categories</option>
                            {categories.map((cat) => (
                                <option key={cat.idCategory} value={cat.strCategory}>
                                    {cat.strCategory}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Difficulty Filter */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty</label>
                            <div className="space-y-2">
                                {difficultyLevels.map((level) => (
                                    <label key={level} className="flex items-center">
                                        <input
                                            type="radio"
                                            name="difficulty"
                                            value={level}
                                            checked={filters.difficulty === level}
                                            onChange={(e) => handleFilterChange('difficulty', e.target.value)}
                                            className="w-4 h-4 text-emerald-600 focus:ring-emerald-500 border-gray-300"
                                        />
                                        <span className="ml-2 text-sm text-gray-700">{level}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Time Filter */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Cooking Time</label>
                            <div className="space-y-2">
                                {timeRanges.map((range) => (
                                    <label key={range.value} className="flex items-center">
                                        <input
                                            type="radio"
                                            name="maxTime"
                                            value={range.value}
                                            checked={filters.maxTime === range.value}
                                            onChange={(e) => handleFilterChange('maxTime', e.target.value)}
                                            className="w-4 h-4 text-emerald-600 focus:ring-emerald-500 border-gray-300"
                                        />
                                        <span className="ml-2 text-sm text-gray-700">{range.label}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Rating Filter */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Minimum Rating</label>
                            <div className="space-y-2">
                                {ratingOptions.map((rating) => (
                                    <label key={rating} className="flex items-center">
                                        <input
                                            type="radio"
                                            name="rating"
                                            value={rating}
                                            checked={filters.rating === rating}
                                            onChange={(e) => handleFilterChange('rating', e.target.value)}
                                            className="w-4 h-4 text-emerald-600 focus:ring-emerald-500 border-gray-300"
                                        />
                                        <span className="ml-2 text-sm text-gray-700 flex items-center">
                                            {rating}
                                            <svg className="w-4 h-4 ml-1 text-yellow-400 fill-current" viewBox="0 0 20 20">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Dietary Restrictions */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Dietary Preferences</label>
                        <div className="flex flex-wrap gap-3">
                            {dietaryOptions.map((dietary) => (
                                <label key={dietary} className="flex items-center">
                                    <input
                                        type="checkbox"
                                        checked={filters.dietary.includes(dietary)}
                                        onChange={() => handleDietaryChange(dietary)}
                                        className="w-4 h-4 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded"
                                    />
                                    <span className="ml-2 text-sm text-gray-700">{dietary}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Ingredients Search */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Search by Ingredients
                        </label>
                        <input
                            type="text"
                            value={filters.ingredients}
                            onChange={(e) => handleFilterChange('ingredients', e.target.value)}
                            placeholder="e.g., chicken, tomatoes, basil"
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        />
                        <p className="text-sm text-gray-500 mt-1">
                            Enter ingredients separated by commas
                        </p>
                    </div>
                </div>
            )}
        </div>
    )
}

export default AdvancedFilters
