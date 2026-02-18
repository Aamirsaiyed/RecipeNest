import React from 'react'

const FeatureCard = ({ icon, title, description }) => {
    return (
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <div className="text-5xl mb-4 text-center">{icon}</div>
            <h3 className="text-2xl font-bold text-emerald-800 mb-4 text-center">{title}</h3>
            <p className="text-emerald-600 leading-relaxed text-center">{description}</p>
        </div>
    )
}

export default FeatureCard
