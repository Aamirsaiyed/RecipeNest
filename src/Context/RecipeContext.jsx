import React from 'react'
import { createContext, useState } from 'react'


export const recipeContext = createContext(null)

const RecipeContext = ({ children }) => {

  const [recipes, setRecipes] = useState([
    {
      id: 1,
      title: "Classic Margherita Pizza",
      image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&h=300&fit=crop&auto=format",
      time: "30 mins",
      difficulty: "Easy",
      rating: 4.8,
      description: "A timeless Italian classic with fresh basil, tomatoes, and mozzarella."
    },
    {
      id: 2,
      title: "Creamy Chicken Alfredo",
      image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400&h=300&fit=crop&auto=format",
      time: "25 mins",
      difficulty: "Medium",
      rating: 4.6,
      description: "Rich and creamy pasta dish that's perfect for dinner."
    },
    {
      id: 3,
      title: "Fresh Garden Salad",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop&auto=format",
      time: "10 mins",
      difficulty: "Easy",
      rating: 4.4,
      description: "Crisp and refreshing salad with seasonal vegetables."
    },
    {
      id: 4,
      title: "Chocolate Chip Cookies",
      image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop&auto=format",
      time: "45 mins",
      difficulty: "Easy",
      rating: 4.9,
      description: "Soft, chewy cookies that are perfect for any occasion."
    },
    {
      id: 5,
      title: "Grilled Salmon",
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop&auto=format",
      time: "20 mins",
      difficulty: "Medium",
      rating: 4.7,
      description: "Perfectly grilled salmon with herbs and lemon."
    },
    {
      id: 6,
      title: "Vegetable Stir Fry",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop&auto=format",
      time: "15 mins",
      difficulty: "Easy",
      rating: 4.5,
      description: "Quick and healthy stir fry with fresh vegetables."
    }
  ]);


  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-600 bg-green-100'
      case 'Medium': return 'text-yellow-600 bg-yellow-100'
      case 'Hard': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const addRecipe = (recipe) => {
    setRecipes([...recipes, recipe])
    console.log(recipes)
  }

  return (
    <recipeContext.Provider value={{ recipes, addRecipe, getDifficultyColor }}>
      {children}
    </recipeContext.Provider>
  )
}

export default RecipeContext