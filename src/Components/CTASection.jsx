import React from 'react'
import { Link } from 'react-router-dom'

const CTASection = () => {
    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-emerald-600 to-emerald-700 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=800&fit=crop&crop=center')] bg-cover bg-center opacity-10"></div>
            <div className="relative max-w-4xl mx-auto text-center">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                    Ready to Start Cooking?
                </h2>
                <p className="text-xl text-emerald-100 mb-8 leading-relaxed">
                    Join thousands of home cooks who have transformed their kitchens with RecipeNest
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        to="/recipes"
                        className="bg-white text-emerald-700 hover:bg-gray-50 px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300"
                    >
                        Browse Recipes
                    </Link>
                    <Link
                        to="/about"
                        className="border-2 border-white text-white hover:bg-white hover:text-emerald-700 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300"
                    >
                        Learn More
                    </Link>
                </div>
            </div>
        </section>
    )
}

export default CTASection
