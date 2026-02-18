import React from 'react'
import Footer from '../Components/Footer'

const About = () => {
    return (
        <>
            <main className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-cream-100 py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <h1 className="text-5xl font-bold text-emerald-800 mb-6">
                            About RecipeNest
                        </h1>
                        <p className="text-xl text-emerald-600 leading-relaxed">
                            Your trusted companion in the culinary world, bringing you closer to the joy of cooking.
                        </p>
                    </div>

                    <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg">
                        <div className="prose prose-lg text-emerald-700 max-w-none">
                            <p className="text-xl mb-6">
                                RecipeNest was born from a simple belief: that great food brings people together, and everyone deserves access to delicious, well-crafted recipes.
                            </p>

                            <p className="mb-6">
                                Whether you're a beginner cook looking for simple weeknight meals or an experienced chef seeking inspiration for your next culinary adventure, RecipeNest provides a carefully curated collection of recipes from around the world.
                            </p>

                            <p className="mb-6">
                                Our mission is to make cooking accessible, enjoyable, and rewarding for everyone, one recipe at a time.
                            </p>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    )
}

export default About