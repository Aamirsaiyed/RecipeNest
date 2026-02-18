import React, { useContext } from 'react'
import { useForm } from 'react-hook-form'
import { recipeContext } from '../Context/RecipeContext'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import Footer from '../Components/Footer'

const Create = () => {

    const { register, handleSubmit, formState: { errors }, reset } = useForm()
    const { addRecipe } = useContext(recipeContext)
    const navigate = useNavigate()

    const onSubmit = (data) => {
        // Transform form data to match our recipe format
        const recipeData = {
            id: Date.now().toString(),
            title: data.title,
            description: data.description,
            image: data.image,
            time: data.cookingTime,
            difficulty: data.difficulty,
            rating: parseFloat(data.rating),
            category: data.category,
            chef: 'RecipeNest User',
            ingredients: data.ingredients ? data.ingredients.split('\n').filter(ing => ing.trim()).map(ing => ({ name: ing.trim() })) : [],
            instructions: data.instructions ? data.instructions.split('\n').filter(inst => inst.trim()).map(inst => ({ step: inst.trim() })) : []
        }

        addRecipe(recipeData);
        toast.success("Recipe added successfully!");
        reset();
        navigate("/recipes")
    }
    return (
        <>
            <main className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-cream-100 py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h1 className="text-4xl font-bold text-emerald-800 mb-4">Create New Recipe</h1>
                        <p className="text-lg text-emerald-600">Share your culinary masterpiece with the community</p>
                    </div>

                    <form className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl" onSubmit={handleSubmit(onSubmit)}>
                        <div className="grid md:grid-cols-2 gap-6">
                            {/* Image URL */}
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-emerald-700 mb-2">Recipe Image URL</label>
                                <input
                                    type="url"
                                    placeholder="https://example.com/recipe-image.jpg"
                                    className="w-full px-4 py-3 border border-emerald-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                                    {...register("image", { required: "Image URL is required" })}
                                />
                                {errors.image && <p className="text-red-500 text-sm mt-1">{errors.image.message}</p>}
                            </div>

                            {/* Recipe Title */}
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-emerald-700 mb-2">Recipe Title</label>
                                <input
                                    type="text"
                                    placeholder="Enter recipe title"
                                    className="w-full px-4 py-3 border border-emerald-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                                    {...register("title", { required: "Title is required" })}
                                />
                                {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
                            </div>

                            {/* Cooking Time */}
                            <div>
                                <label className="block text-sm font-medium text-emerald-700 mb-2">Cooking Time</label>
                                <input
                                    type="text"
                                    placeholder="e.g., 30 mins"
                                    className="w-full px-4 py-3 border border-emerald-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                                    {...register("cookingTime", { required: "Cooking time is required" })}
                                />
                                {errors.cookingTime && <p className="text-red-500 text-sm mt-1">{errors.cookingTime.message}</p>}
                            </div>

                            {/* Rating */}
                            <div>
                                <label className="block text-sm font-medium text-emerald-700 mb-2">Rating (1-5)</label>
                                <input
                                    type="number"
                                    step="0.1"
                                    min="1"
                                    max="5"
                                    placeholder="4.5"
                                    className="w-full px-4 py-3 border border-emerald-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                                    {...register("rating", {
                                        required: "Rating is required",
                                        min: { value: 1, message: "Minimum rating is 1" },
                                        max: { value: 5, message: "Maximum rating is 5" }
                                    })}
                                />
                                {errors.rating && <p className="text-red-500 text-sm mt-1">{errors.rating.message}</p>}
                            </div>

                            {/* Difficulty */}
                            <div>
                                <label className="block text-sm font-medium text-emerald-700 mb-2">Difficulty Level</label>
                                <select
                                    className="w-full px-4 py-3 border border-emerald-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                                    {...register("difficulty", { required: "Difficulty level is required" })}
                                >
                                    <option value="">Select difficulty</option>
                                    <option value="Easy">Easy</option>
                                    <option value="Medium">Medium</option>
                                    <option value="Hard">Hard</option>
                                </select>
                                {errors.difficulty && <p className="text-red-500 text-sm mt-1">{errors.difficulty.message}</p>}
                            </div>

                            {/* Category */}
                            <div>
                                <label className="block text-sm font-medium text-emerald-700 mb-2">Category</label>
                                <select
                                    className="w-full px-4 py-3 border border-emerald-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                                    {...register("category", { required: "Category is required" })}
                                >
                                    <option value="">Select a category</option>
                                    <option value="Chicken">Chicken</option>
                                    <option value="Beef">Beef</option>
                                    <option value="Seafood">Seafood</option>
                                    <option value="Vegetarian">Vegetarian</option>
                                    <option value="Dessert">Dessert</option>
                                    <option value="Breakfast">Breakfast</option>
                                    <option value="Side">Side</option>
                                    <option value="Other">Other</option>
                                </select>
                                {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category.message}</p>}
                            </div>

                            {/* Description */}
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-emerald-700 mb-2">Recipe Description</label>
                                <textarea
                                    rows="4"
                                    placeholder="Describe your recipe..."
                                    className="w-full px-4 py-3 border border-emerald-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                                    {...register("description", { required: "Description is required" })}
                                />
                                {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>}
                            </div>

                            {/* Ingredients */}
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-emerald-700 mb-2">Ingredients (one per line)</label>
                                <textarea
                                    rows="6"
                                    placeholder="1 cup flour&#10;2 eggs&#10;1/2 cup milk&#10;..."
                                    className="w-full px-4 py-3 border border-emerald-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                                    {...register("ingredients")}
                                />
                            </div>

                            {/* Instructions */}
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-emerald-700 mb-2">Instructions (one step per line)</label>
                                <textarea
                                    rows="8"
                                    placeholder="Preheat oven to 350°F&#10;Mix dry ingredients in a bowl&#10;Add wet ingredients and stir&#10;..."
                                    className="w-full px-4 py-3 border border-emerald-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                                    {...register("instructions")}
                                />
                            </div>
                        </div>

                        <div className="flex justify-center mt-8">
                            <button
                                type="submit"
                                className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
                            >
                                Create Recipe
                            </button>
                        </div>
                    </form>
                </div>
            </main>
            <Footer />
        </>
    )
}

export default Create