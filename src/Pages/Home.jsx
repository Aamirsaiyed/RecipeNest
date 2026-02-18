import React from 'react'
import HeroSection from '../Components/HeroSection'
import FeaturesSection from '../Components/FeaturesSection'
import PopularRecipesSection from '../Components/PopularRecipesSection'
import StatisticsSection from '../Components/StatisticsSection'
import CTASection from '../Components/CTASection'
import Footer from '../Components/Footer'

const Home = () => {
    return (
        <>
            <main className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-cream-100">
                <HeroSection />
                <FeaturesSection />
                <PopularRecipesSection />
                <StatisticsSection />
                <CTASection />
            </main>
            <Footer />
        </>
    )
}

export default Home