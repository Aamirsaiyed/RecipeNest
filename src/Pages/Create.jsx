import React, { useContext } from 'react'
import { useForm } from 'react-hook-form'
import { nanoid } from 'nanoid'
import { recipeContext } from '../Context/RecipeContext'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const Create = () => {

    const { register, handleSubmit, formState: { errors }, reset } = useForm()
    const { addRecipe } = useContext(recipeContext)
    const navigate = useNavigate()

    const onSubmit = (data) => {
        //nanoid
        data.id = nanoid()
        addRecipe(data);
        toast.success("Recipe added successfully!");
        reset();
        navigate("/recipes")

    }
    return (
        <div>
            <main className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-cream-100 py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <form action="" className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg" onSubmit={handleSubmit(onSubmit)}>
                        <div className="mb-6">
                            <input type="text" placeholder="Recipe Title" className="block border-b border-gray-300 outline-0 p-2 rounded-md bg-transparent backdrop-blur-sm w-full"
                                {...register("title", { required: "Title is required" })} />
                            <small className='text-red-500'>{errors.title?.message}</small>

                        </div>
                        <div className="mb-6">
                            <textarea placeholder="Recipe Description" className="block border-b border-gray-300 outline-0 p-2 rounded-md bg-transparent backdrop-blur-sm w-full"
                                {...register("description", { required: "Description is required" })} />
                            <small className='text-red-500'>{errors.description?.message}</small>
                        </div>
                        <div className="mb-6">
                            <input type="text" placeholder="Cooking Time" className="block border-b border-gray-300 outline-0 p-2 rounded-md bg-transparent backdrop-blur-sm w-full"
                                {...register("cookingTime", { required: "Cooking time is required" })} />
                            <small className='text-red-500'>{errors.cookingTime?.message}</small>
                        </div>
                        <div className="mb-6">
                            <select name="difficulty" id="" className="block border-b border-gray-300 outline-0 p-2 rounded-md bg-transparent backdrop-blur-sm w-full"
                                {...register("difficulty", { required: "Difficulty level is required" })}>
                                <option value="">Select difficulty</option>
                                <option value="Easy">Easy</option>
                                <option value="Medium">Medium</option>
                                <option value="Hard">Hard</option>
                            </select>
                            <small className='text-red-500'>{errors.difficulty?.message}</small>
                        </div>
                        <div className="mb-6">
                            <select name="category" id="" className="block border-b border-gray-300 outline-0 p-2 rounded-md bg-transparent backdrop-blur-sm w-full"
                                {...register("category", { required: "Category is required" })}>
                                <option value="">Select a category</option>
                                <option value="Quick Meals">Quick Meals</option>
                                <option value="Healthy Options">Healthy Options</option>
                                <option value="Popular">Popular</option>
                            </select>
                            <small className='text-red-500'>{errors.category?.message}</small>
                        </div>
                        <div className="mb-6">
                            <input type="url" placeholder="Image URL" className="block border-b border-gray-300 outline-0 p-2 rounded-md bg-transparent backdrop-blur-sm w-full"
                                {...register("image", { required: "Image URL is required" })} />
                            <small className='text-red-500'>{errors.image?.message}</small>
                        </div>

                        {/* chief name */}
                        <div className="mb-6">
                            <input type="text" placeholder="Chef Name" className="block border-b border-gray-300 outline-0 p-2 rounded-md bg-transparent backdrop-blur-sm w-full"
                                {...register("chef", { required: "Chef name is required" })} />
                            <small className='text-red-500'>{errors.chef?.message}</small>

                        </div>
                        <button type="submit" className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 transform hover:scale-105">
                            Save Recipe
                        </button>
                    </form>


                </div>
            </main>
        </div>
    )
}

export default Create