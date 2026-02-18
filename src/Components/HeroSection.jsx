import React from 'react'
import { Link } from 'react-router-dom'

const HeroSection = () => {
    return (
        <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Hero Content */}
                    <div className="space-y-8 animate-fade-in">
                        <div className="space-y-4">
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-emerald-800 leading-tight animate-slide-in-left">
                                Discover Your
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-600 block">
                                    Culinary Journey
                                </span>
                            </h1>
                            <p className="text-xl md:text-2xl text-emerald-600 leading-relaxed max-w-2xl animate-fade-in-delay">
                                From quick weeknight dinners to elaborate weekend feasts, find the perfect recipe for every occasion and skill level.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up">
                            <Link
                                to="/recipes"
                                className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300 text-center"
                            >
                                Explore Recipes
                            </Link>
                            <Link
                                to="/create"
                                className="border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 text-center transform hover:scale-[1.02]"
                            >
                                Create Recipe
                            </Link>
                        </div>

                        <div className="flex flex-wrap gap-8 pt-8">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-orange-600">1000+</div>
                                <div className="text-emerald-600 font-medium">Recipes</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-orange-600">50k+</div>
                                <div className="text-emerald-600 font-medium">Happy Cooks</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-orange-600">25+</div>
                                <div className="text-emerald-600 font-medium">Cuisines</div>
                            </div>
                        </div>
                    </div>

                    {/* Hero Image */}
                    <div className="relative">
                        <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
                            <img
                                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=800&fit=crop&crop=center"
                                alt="Beautiful cooking setup with fresh ingredients"
                                className="w-full h-[500px] md:h-[600px] object-cover"
                            />
                        </div>
                        {/* Floating Recipe Cards */}
                        <div className="absolute -top-4 -left-4 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl z-20 transform -rotate-6 hover:rotate-0 transition-transform duration-300">
                            <div className="flex items-center space-x-3">
                                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-amber-500 rounded-full flex items-center justify-center text-white font-bold">
                                    ⭐
                                </div>
                                <div>
                                    <div className="font-semibold text-emerald-800">4.9/5</div>
                                    <div className="text-sm text-emerald-600">User Rating</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HeroSection
