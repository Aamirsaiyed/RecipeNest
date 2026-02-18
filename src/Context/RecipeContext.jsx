import React, { createContext, useState, useEffect } from 'react'
import { recipeService, transformMealData } from '../utils/recipeService'

export const recipeContext = createContext(null)

const RecipeContext = ({ children }) => {
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [categories, setCategories] = useState([])
  const [favorites, setFavorites] = useState(() => {
    // Load favorites from localStorage on initialization
    const savedFavorites = localStorage.getItem('recipeNestFavorites')
    return savedFavorites ? JSON.parse(savedFavorites) : []
  })

  // Save favorites to localStorage whenever favorites state changes
  useEffect(() => {
    localStorage.setItem('recipeNestFavorites', JSON.stringify(favorites))
  }, [favorites])

  // Fetch initial recipes on component mount
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setLoading(true)
        setError(null)

        // Fetch random recipes and categories in parallel
        const [randomRecipes, categoriesData] = await Promise.all([
          recipeService.getRandomRecipes(12), // Fetch 12 random recipes
          recipeService.getCategories()
        ])

        // Transform the recipe data
        const transformedRecipes = randomRecipes.map(meal => transformMealData(meal)).filter(Boolean)

        setRecipes(transformedRecipes)
        setCategories(categoriesData)
      } catch (err) {
        console.error('Failed to fetch initial data:', err)
        setError('Failed to load recipes. Please try again.')

        // Fallback to static data if API fails
        setRecipes([
          {
            id: '1',
            title: "Classic Margherita Pizza",
            image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&h=300&fit=crop&auto=format",
            time: "30 mins",
            difficulty: "Easy",
            rating: 4.8,
            description: "A timeless Italian classic with fresh basil, tomatoes, and mozzarella.",
            category: "Popular",
            chef: "RecipeNest Chef",
            ingredients: [
              { name: "Pizza dough", amount: "1 piece" },
              { name: "Tomato sauce", amount: "1/2 cup" },
              { name: "Mozzarella cheese", amount: "200g" },
              { name: "Fresh basil", amount: "10 leaves" }
            ],
            instructions: [
              { step: "Preheat oven to 250°C." },
              { step: "Roll out the pizza dough on a floured surface." },
              { step: "Spread tomato sauce evenly over the dough." },
              { step: "Add mozzarella cheese and fresh basil." },
              { step: "Bake for 10-12 minutes until golden." }
            ]
          }
        ])
      } finally {
        setLoading(false)
      }
    }

    fetchInitialData()
  }, [])

  // Search recipes function
  const searchRecipes = async (searchTerm) => {
    try {
      setLoading(true)
      setError(null)

      if (!searchTerm.trim()) {
        // If empty search, fetch random recipes again
        const randomRecipes = await recipeService.getRandomRecipes(12)
        const transformedRecipes = randomRecipes.map(meal => transformMealData(meal)).filter(Boolean)
        setRecipes(transformedRecipes)
      } else {
        const searchResults = await recipeService.searchRecipesByName(searchTerm)
        const transformedRecipes = searchResults.map(meal => transformMealData(meal)).filter(Boolean)
        setRecipes(transformedRecipes)
      }
    } catch (err) {
      console.error('Search failed:', err)
      setError('Search failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // Filter recipes by category
  const filterRecipesByCategory = async (category) => {
    try {
      setLoading(true)
      setError(null)

      if (category === 'All' || !category) {
        // Fetch random recipes for "All" category
        const randomRecipes = await recipeService.getRandomRecipes(12)
        const transformedRecipes = randomRecipes.map(meal => transformMealData(meal)).filter(Boolean)
        setRecipes(transformedRecipes)
      } else {
        const categoryRecipes = await recipeService.getRecipesByCategory(category)
        const transformedRecipes = categoryRecipes.slice(0, 12).map(meal => transformMealData(meal)).filter(Boolean)
        setRecipes(transformedRecipes)
      }
    } catch (err) {
      console.error('Filter failed:', err)
      setError('Failed to filter recipes. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // Get recipe details by ID
  const getRecipeDetails = async (id) => {
    try {
      const recipe = await recipeService.getRecipeById(id)
      return transformMealData(recipe)
    } catch (err) {
      console.error('Failed to fetch recipe details:', err)
      throw new Error('Failed to load recipe details')
    }
  }

  // Add a new recipe (for Create form)
  const addRecipe = (newRecipe) => {
    const recipe = {
      ...newRecipe,
      id: Date.now().toString(), // Simple ID generation for local recipes
    }
    setRecipes(prev => [recipe, ...prev])
  }

  // Favorites functionality
  const addToFavorites = (recipe) => {
    setFavorites(prev => {
      const isAlreadyFavorite = prev.some(fav => fav.id === recipe.id)
      if (isAlreadyFavorite) {
        return prev // Recipe is already in favorites
      }
      return [...prev, recipe]
    })
  }

  const removeFromFavorites = (recipeId) => {
    setFavorites(prev => prev.filter(fav => fav.id !== recipeId))
  }

  const toggleFavorite = (recipe) => {
    const isAlreadyFavorite = favorites.some(fav => fav.id === recipe.id)
    if (isAlreadyFavorite) {
      removeFromFavorites(recipe.id)
    } else {
      addToFavorites(recipe)
    }
  }

  const isFavorite = (recipeId) => {
    return favorites.some(fav => fav.id === recipeId)
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-600 bg-green-100'
      case 'Medium': return 'text-yellow-600 bg-yellow-100'
      case 'Hard': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const contextValue = {
    recipes,
    loading,
    error,
    categories,
    favorites,
    addRecipe,
    searchRecipes,
    filterRecipesByCategory,
    getRecipeDetails,
    getDifficultyColor,
    addToFavorites,
    removeFromFavorites,
    toggleFavorite,
    isFavorite
  }

  return (
    <recipeContext.Provider value={contextValue}>
      {children}
    </recipeContext.Provider>
  )
}

export default RecipeContext