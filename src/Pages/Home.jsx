import React from 'react'
import HeroSection from '../Components/HeroSection'
import FeaturesSection from '../Components/FeaturesSection'
import PopularRecipesSection from '../Components/PopularRecipesSection'
import CTASection from '../Components/CTASection'

const Home = () => {
    return (
        <>
            <main className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-cream-100">
                <HeroSection />
                <FeaturesSection />
                <PopularRecipesSection />
                <CTASection />
            </main>
          
        </>
    )
}

export default Home