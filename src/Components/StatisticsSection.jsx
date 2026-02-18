import React, { useState, useEffect } from 'react'

const AnimatedStatCard = ({ icon, endValue, label, duration = 2000 }) => {
    const [currentValue, setCurrentValue] = useState(0)
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true)
                }
            },
            { threshold: 0.1 }
        )

        const element = document.getElementById(`stat-${label.replace(/\s+/g, '-').toLowerCase()}`)
        if (element) {
            observer.observe(element)
        }

        return () => observer.disconnect()
    }, [label])

    useEffect(() => {
        if (isVisible) {
            const increment = endValue / (duration / 50)
            let current = 0

            const timer = setInterval(() => {
                current += increment
                if (current >= endValue) {
                    setCurrentValue(endValue)
                    clearInterval(timer)
                } else {
                    setCurrentValue(Math.floor(current))
                }
            }, 50)

            return () => clearInterval(timer)
        }
    }, [isVisible, endValue, duration])

    return (
        <div
            id={`stat-${label.replace(/\s+/g, '-').toLowerCase()}`}
            className={`bg-white/80 backdrop-blur-sm rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-500 transform hover:scale-105 ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'
                }`}
        >
            <div className="text-4xl mb-4">{icon}</div>
            <div className="text-4xl font-bold text-emerald-800 mb-2">
                {currentValue.toLocaleString()}{endValue >= 1000 ? '+' : ''}
            </div>
            <div className="text-emerald-600 font-medium">{label}</div>
        </div>
    )
}

const StatisticsSection = () => {
    const stats = [
        { icon: "👨‍🍳", endValue: 5000, label: "Happy Cooks" },
        { icon: "🍽️", endValue: 1200, label: "Delicious Recipes" },
        { icon: "⭐", endValue: 98, label: "Satisfaction Rate" },
        { icon: "🌍", endValue: 50, label: "Countries" }
    ]

    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-emerald-800 mb-4 animate-fade-in">
                        Our Growing Community
                    </h2>
                    <p className="text-xl text-emerald-600 max-w-3xl mx-auto leading-relaxed animate-fade-in-delay">
                        Join thousands of food lovers who have discovered their passion for cooking with RecipeNest
                    </p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <AnimatedStatCard
                            key={index}
                            icon={stat.icon}
                            endValue={stat.endValue}
                            label={stat.label}
                            duration={2000 + index * 200} // Stagger the animations
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default StatisticsSection
