import apiClient from './api'

// Recipe API service functions
export const recipeService = {
    // Get random recipes for home page
    getRandomRecipes: async (count = 10) => {
        try {
            // Use Promise.all for parallel requests (limited to avoid rate limiting)
            const batchSize = 5;
            const batches = Math.ceil(count / batchSize);
            const allRecipes = [];

            for (let i = 0; i < batches; i++) {
                const currentBatchSize = Math.min(batchSize, count - (i * batchSize));
                const promises = Array(currentBatchSize).fill().map(() =>
                    apiClient.get('/random.php').then(res => res.data.meals?.[0])
                );

                const batchResults = await Promise.all(promises);
                allRecipes.push(...batchResults.filter(Boolean));

                // Small delay between batches to be API-friendly
                if (i < batches - 1) await new Promise(resolve => setTimeout(resolve, 100));
            }

            return allRecipes;
        } catch (error) {
            console.error('Error fetching random recipes:', error)
            throw error
        }
    },

    // Search recipes by name
    searchRecipesByName: async (name) => {
        try {
            const response = await apiClient.get(`/search.php?s=${encodeURIComponent(name)}`)
            return response.data.meals || []
        } catch (error) {
            console.error('Error searching recipes by name:', error)
            throw error
        }
    },

    // Get recipes by category
    getRecipesByCategory: async (category) => {
        try {
            const response = await apiClient.get(`/filter.php?c=${encodeURIComponent(category)}`)
            return response.data.meals || []
        } catch (error) {
            console.error('Error fetching recipes by category:', error)
            throw error
        }
    },

    // Get recipe details by ID
    getRecipeById: async (id) => {
        try {
            const response = await apiClient.get(`/lookup.php?i=${id}`)
            return response.data.meals ? response.data.meals[0] : null
        } catch (error) {
            console.error('Error fetching recipe by ID:', error)
            throw error
        }
    },

    // Get all categories
    getCategories: async () => {
        try {
            const response = await apiClient.get('/categories.php')
            return response.data.categories || []
        } catch (error) {
            console.error('Error fetching categories:', error)
            throw error
        }
    },

    // Get recipes by first letter
    getRecipesByFirstLetter: async (letter) => {
        try {
            const response = await apiClient.get(`/search.php?f=${letter}`)
            return response.data.meals || []
        } catch (error) {
            console.error('Error fetching recipes by first letter:', error)
            throw error
        }
    }
}

// Utility function to transform TheMealDB data to our app format
export const transformMealData = (meal) => {
    if (!meal) return null

    // Extract ingredients and measurements
    const ingredients = []
    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`]
        const measure = meal[`strMeasure${i}`]
        if (ingredient && ingredient.trim()) {
            ingredients.push({
                name: ingredient.trim(),
                amount: measure ? measure.trim() : ''
            })
        }
    }

    // Generate varied difficulty levels based on number of ingredients and complexity
    const getVariedDifficulty = (ingredientCount, mealName, instructions) => {
        const nameHash = mealName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
        const instructionWords = instructions ? instructions.split(' ').length : 50
        const complexityScore = (ingredientCount * 2) + (instructionWords / 20)

        // Add some variation based on name hash
        const baseLevel = nameHash % 3

        if (complexityScore <= 15) {
            return ['Easy', 'Easy', 'Medium'][baseLevel]
        } else if (complexityScore <= 30) {
            return ['Easy', 'Medium', 'Medium'][baseLevel]
        } else {
            return ['Medium', 'Medium', 'Hard'][baseLevel]
        }
    }

    // Generate varied cooking times based on category and ingredients
    const getVariedCookingTime = (category, ingredientCount, mealName) => {
        const nameHash = mealName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
        const timeVariation = nameHash % 4

        let baseTimes = []
        switch (category?.toLowerCase()) {
            case 'dessert':
                baseTimes = ['30 mins', '45 mins', '60 mins', '90 mins']
                break
            case 'breakfast':
                baseTimes = ['10 mins', '15 mins', '20 mins', '25 mins']
                break
            case 'chicken':
            case 'beef':
            case 'pork':
            case 'lamb':
                baseTimes = ['45 mins', '60 mins', '90 mins', '120 mins']
                break
            case 'seafood':
                baseTimes = ['15 mins', '25 mins', '30 mins', '40 mins']
                break
            case 'vegetarian':
            case 'vegan':
                baseTimes = ['20 mins', '30 mins', '45 mins', '60 mins']
                break
            case 'pasta':
                baseTimes = ['15 mins', '20 mins', '25 mins', '30 mins']
                break
            case 'side':
                baseTimes = ['10 mins', '15 mins', '20 mins', '25 mins']
                break
            case 'starter':
                baseTimes = ['15 mins', '20 mins', '30 mins', '40 mins']
                break
            default:
                baseTimes = ['30 mins', '40 mins', '50 mins', '60 mins']
        }

        // Adjust time based on ingredient count for more realism
        if (ingredientCount <= 4) {
            return baseTimes[Math.min(timeVariation, 1)] // Shorter times for fewer ingredients
        } else if (ingredientCount <= 8) {
            return baseTimes[timeVariation] // Standard times
        } else if (ingredientCount <= 12) {
            return baseTimes[Math.max(timeVariation, 2)] // Longer times for more ingredients
        } else {
            return baseTimes[3] // Longest time for complex recipes
        }
    }

    // Generate more realistic ratings with better distribution
    const getVariedRating = (mealName, category) => {
        const nameHash = mealName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
        const categoryHash = category ? category.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) : 0

        // Create rating between 3.5 and 5.0 with better distribution
        const combinedHash = (nameHash + categoryHash) % 100
        let baseRating = 3.5

        if (combinedHash < 10) {
            baseRating = 3.5 + (combinedHash / 20) // 3.5-4.0 (10% chance)
        } else if (combinedHash < 30) {
            baseRating = 4.0 + ((combinedHash - 10) / 50) // 4.0-4.4 (20% chance)
        } else if (combinedHash < 70) {
            baseRating = 4.2 + ((combinedHash - 30) / 80) // 4.2-4.7 (40% chance)
        } else {
            baseRating = 4.5 + ((combinedHash - 70) / 60) // 4.5-5.0 (30% chance)
        }

        return Math.min(5.0, Math.max(3.5, baseRating)).toFixed(1)
    }

    // Generate better descriptions
    const generateDescription = (meal) => {
        if (meal.strInstructions && meal.strInstructions.length > 100) {
            // Extract first meaningful sentence
            const sentences = meal.strInstructions.split('.').filter(s => s.trim().length > 20)
            if (sentences.length > 0) {
                const firstSentence = sentences[0].trim()
                return firstSentence.length > 150 ? firstSentence.substring(0, 150) + '...' : firstSentence + '.'
            }
        }

        // Fallback descriptions based on category and area
        const area = meal.strArea || 'International'
        const category = meal.strCategory || 'Main Course'

        const descriptions = [
            `A delicious ${area.toLowerCase()} ${category.toLowerCase()} that's perfect for any occasion.`,
            `Experience authentic ${area.toLowerCase()} flavors with this traditional ${category.toLowerCase()} recipe.`,
            `This ${category.toLowerCase()} brings the best of ${area.toLowerCase()} cuisine to your table.`,
            `A wonderful ${area.toLowerCase()} dish that combines fresh ingredients and bold flavors.`
        ]

        const nameHash = meal.strMeal.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
        return descriptions[nameHash % descriptions.length]
    }

    const difficulty = getVariedDifficulty(ingredients.length, meal.strMeal, meal.strInstructions)
    const cookingTime = getVariedCookingTime(meal.strCategory, ingredients.length, meal.strMeal)
    const rating = getVariedRating(meal.strMeal, meal.strCategory)
    const description = generateDescription(meal)

    // Transform to our app's recipe format
    return {
        id: meal.idMeal,
        title: meal.strMeal,
        description: description,
        image: meal.strMealThumb,
        time: cookingTime,
        difficulty: difficulty,
        rating: rating,
        category: meal.strCategory || 'Main Course',
        chef: `${meal.strArea || 'International'} Chef`,
        ingredients: ingredients,
        instructions: meal.strInstructions ?
            meal.strInstructions.split(/[.!?]+/).filter(step => step.trim().length > 10).map((step, index) => ({
                step: step.trim() + '.'
            })) : [],
        area: meal.strArea || 'International',
        tags: meal.strTags ? meal.strTags.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0) : [],
        youtubeUrl: meal.strYoutube || null,
        sourceUrl: meal.strSource || null
    }
}
