import React from 'react'
import FeatureCard from './FeatureCard'

const FeaturesSection = () => {
    const features = [
        {
            icon: "🍳",
            title: "Easy Cooking",
            description: "Simple, step-by-step instructions that anyone can follow"
        },
        {
            icon: "🌍",
            title: "Global Cuisines",
            description: "Discover authentic recipes from around the world"
        },
        {
            icon: "⏱️",
            title: "Quick Meals",
            description: "Find delicious recipes that fit your busy schedule"
        }
    ]

    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-emerald-800 mb-4">
                        Why Choose RecipeNest?
                    </h2>
                    <p className="text-xl text-emerald-600 max-w-3xl mx-auto leading-relaxed">
                        We make cooking accessible, enjoyable, and rewarding for everyone, from beginners to seasoned chefs.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <FeatureCard
                            key={index}
                            icon={feature.icon}
                            title={feature.title}
                            description={feature.description}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default FeaturesSection
