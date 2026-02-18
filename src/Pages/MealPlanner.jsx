import React, { useState, useContext, useEffect } from 'react'
import { recipeContext } from '../Context/RecipeContext'
import Modal from '../Components/ui/Modal'
import Toast from '../Components/ui/Toast'

const MealPlanner = () => {
    const { recipes, getRecipeDetails } = useContext(recipeContext)
    const [mealPlan, setMealPlan] = useState(() => {
        const saved = localStorage.getItem('recipeNestMealPlan')
        return saved ? JSON.parse(saved) : {}
    })
    const [shoppingList, setShoppingList] = useState(() => {
        const saved = localStorage.getItem('recipeNestShoppingList')
        return saved ? JSON.parse(saved) : []
    })
    const [showRecipeModal, setShowRecipeModal] = useState(false)
    const [selectedDay, setSelectedDay] = useState('')
    const [selectedMeal, setSelectedMeal] = useState('')
    const [showShoppingList, setShowShoppingList] = useState(false)
    const [showToast, setShowToast] = useState(false)
    const [toastMessage, setToastMessage] = useState('')

    const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    const mealTypes = ['Breakfast', 'Lunch', 'Dinner', 'Snacks']

    useEffect(() => {
        localStorage.setItem('recipeNestMealPlan', JSON.stringify(mealPlan))
    }, [mealPlan])

    useEffect(() => {
        localStorage.setItem('recipeNestShoppingList', JSON.stringify(shoppingList))
    }, [shoppingList])

    const addRecipeToMealPlan = (recipe, day, meal) => {
        setMealPlan(prev => ({
            ...prev,
            [day]: {
                ...prev[day],
                [meal]: recipe
            }
        }))
        setShowRecipeModal(false)
        showToastMessage(`Added ${recipe.title} to ${day} ${meal}`)
    }

    const removeFromMealPlan = (day, meal) => {
        setMealPlan(prev => {
            const newPlan = { ...prev }
            if (newPlan[day]) {
                delete newPlan[day][meal]
                if (Object.keys(newPlan[day]).length === 0) {
                    delete newPlan[day]
                }
            }
            return newPlan
        })
        showToastMessage('Recipe removed from meal plan')
    }

    const generateShoppingList = async () => {
        const ingredients = new Map()

        for (const day of Object.keys(mealPlan)) {
            for (const meal of Object.keys(mealPlan[day])) {
                const recipe = mealPlan[day][meal]
                if (recipe && recipe.ingredients) {
                    recipe.ingredients.forEach(ingredient => {
                        const key = ingredient.name.toLowerCase()
                        if (ingredients.has(key)) {
                            // Combine amounts (simplified - in real app you'd need unit conversion)
                            ingredients.set(key, {
                                name: ingredient.name,
                                amount: `${ingredients.get(key).amount} + ${ingredient.amount}`,
                                checked: false
                            })
                        } else {
                            ingredients.set(key, {
                                name: ingredient.name,
                                amount: ingredient.amount,
                                checked: false
                            })
                        }
                    })
                }
            }
        }

        setShoppingList(Array.from(ingredients.values()))
        showToastMessage('Shopping list generated!')
    }

    const toggleIngredientCheck = (index) => {
        setShoppingList(prev => prev.map((item, i) =>
            i === index ? { ...item, checked: !item.checked } : item
        ))
    }

    const showToastMessage = (message) => {
        setToastMessage(message)
        setShowToast(true)
    }

    const openRecipeModal = (day, meal) => {
        setSelectedDay(day)
        setSelectedMeal(meal)
        setShowRecipeModal(true)
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-cream-100 py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-emerald-800 mb-4">Meal Planner</h1>
                    <p className="text-xl text-emerald-600 max-w-3xl mx-auto">
                        Plan your week ahead and generate shopping lists automatically
                    </p>
                </div>

                <div className="mb-8 flex flex-wrap gap-4 justify-center">
                    <button
                        onClick={generateShoppingList}
                        className="bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 transition-colors font-medium"
                    >
                        Generate Shopping List
                    </button>
                    <button
                        onClick={() => setShowShoppingList(true)}
                        className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors font-medium"
                    >
                        View Shopping List ({shoppingList.length})
                    </button>
                </div>

                {/* Weekly Meal Plan Grid */}
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-emerald-50">
                                    <th className="px-6 py-4 text-left text-sm font-medium text-emerald-800 uppercase tracking-wider">
                                        Day / Meal
                                    </th>
                                    {mealTypes.map(meal => (
                                        <th key={meal} className="px-6 py-4 text-left text-sm font-medium text-emerald-800 uppercase tracking-wider">
                                            {meal}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {daysOfWeek.map(day => (
                                    <tr key={day} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                            {day}
                                        </td>
                                        {mealTypes.map(meal => (
                                            <td key={`${day}-${meal}`} className="px-6 py-4 whitespace-nowrap">
                                                {mealPlan[day]?.[meal] ? (
                                                    <div className="group relative">
                                                        <div className="bg-emerald-100 rounded-lg p-3 cursor-pointer hover:bg-emerald-200 transition-colors">
                                                            <div className="text-sm font-medium text-emerald-800 truncate">
                                                                {mealPlan[day][meal].title}
                                                            </div>
                                                            <div className="text-xs text-emerald-600 mt-1">
                                                                {mealPlan[day][meal].time} • {mealPlan[day][meal].difficulty}
                                                            </div>
                                                        </div>
                                                        <button
                                                            onClick={() => removeFromMealPlan(day, meal)}
                                                            className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-red-600 transition-all"
                                                        >
                                                            ×
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <button
                                                        onClick={() => openRecipeModal(day, meal)}
                                                        className="w-full border-2 border-dashed border-gray-300 rounded-lg p-3 text-gray-400 hover:border-emerald-300 hover:text-emerald-600 transition-colors"
                                                    >
                                                        + Add Recipe
                                                    </button>
                                                )}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Recipe Selection Modal */}
                <Modal
                    isOpen={showRecipeModal}
                    onClose={() => setShowRecipeModal(false)}
                    title={`Add Recipe for ${selectedDay} ${selectedMeal}`}
                    size="lg"
                >
                    <div className="p-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
                            {recipes.map(recipe => (
                                <div
                                    key={recipe.id}
                                    className="border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                                    onClick={() => addRecipeToMealPlan(recipe, selectedDay, selectedMeal)}
                                >
                                    <img
                                        src={recipe.image}
                                        alt={recipe.title}
                                        className="w-full h-32 object-cover rounded-md mb-3"
                                    />
                                    <h4 className="font-medium text-gray-900 mb-1">{recipe.title}</h4>
                                    <div className="text-sm text-gray-500">
                                        {recipe.time} • {recipe.difficulty} • ⭐ {recipe.rating}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </Modal>

                {/* Shopping List Modal */}
                <Modal
                    isOpen={showShoppingList}
                    onClose={() => setShowShoppingList(false)}
                    title="Shopping List"
                    size="md"
                >
                    <div className="p-6">
                        {shoppingList.length > 0 ? (
                            <div className="space-y-3">
                                {shoppingList.map((item, index) => (
                                    <div key={index} className="flex items-center space-x-3">
                                        <input
                                            type="checkbox"
                                            checked={item.checked}
                                            onChange={() => toggleIngredientCheck(index)}
                                            className="w-4 h-4 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded"
                                        />
                                        <span className={`flex-1 ${item.checked ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                                            {item.name}
                                        </span>
                                        <span className="text-sm text-gray-500">{item.amount}</span>
                                    </div>
                                ))}
                                <div className="pt-4 border-t">
                                    <button
                                        onClick={() => setShoppingList(prev => prev.map(item => ({ ...item, checked: false })))}
                                        className="text-sm text-emerald-600 hover:text-emerald-700"
                                    >
                                        Uncheck All
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="text-center py-8 text-gray-500">
                                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.1 5.4M7 13h10m-10 0L5.4 5M17 13v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6" />
                                    </svg>
                                </div>
                                <p>No items in shopping list</p>
                                <p className="text-sm">Add recipes to your meal plan first</p>
                            </div>
                        )}
                    </div>
                </Modal>

                {/* Toast Notifications */}
                {showToast && (
                    <Toast
                        message={toastMessage}
                        type="success"
                        onClose={() => setShowToast(false)}
                    />
                )}
            </div>
        </div>
    )
}

export default MealPlanner
