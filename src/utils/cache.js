// Cache utility for storing recipe data
class RecipeCache {
    constructor() {
        this.cache = new Map()
        this.ttl = 10 * 60 * 1000 // 10 minutes
    }

    set(key, data) {
        this.cache.set(key, {
            data,
            timestamp: Date.now()
        })
    }

    get(key) {
        const item = this.cache.get(key)
        if (!item) return null

        // Check if cache has expired
        if (Date.now() - item.timestamp > this.ttl) {
            this.cache.delete(key)
            return null
        }

        return item.data
    }

    clear() {
        this.cache.clear()
    }

    has(key) {
        return this.cache.has(key) && this.get(key) !== null
    }
}

export const recipeCache = new RecipeCache()

// Enhanced API service with caching
export const cachedRecipeService = {
    async getRandomRecipes(count = 10) {
        const cacheKey = `random-${count}`

        // Try to get from cache first
        const cached = recipeCache.get(cacheKey)
        if (cached) {
            return cached
        }

        try {
            const recipes = await recipeService.getRandomRecipes(count)
            recipeCache.set(cacheKey, recipes)
            return recipes
        } catch (error) {
            throw error
        }
    },

    async getRecipeById(id) {
        const cacheKey = `recipe-${id}`

        const cached = recipeCache.get(cacheKey)
        if (cached) {
            return cached
        }

        try {
            const recipe = await recipeService.getRecipeById(id)
            if (recipe) {
                recipeCache.set(cacheKey, recipe)
            }
            return recipe
        } catch (error) {
            throw error
        }
    },

    async searchRecipesByName(name) {
        const cacheKey = `search-${name.toLowerCase()}`

        const cached = recipeCache.get(cacheKey)
        if (cached) {
            return cached
        }

        try {
            const recipes = await recipeService.searchRecipesByName(name)
            recipeCache.set(cacheKey, recipes)
            return recipes
        } catch (error) {
            throw error
        }
    },

    async getRecipesByCategory(category) {
        const cacheKey = `category-${category}`

        const cached = recipeCache.get(cacheKey)
        if (cached) {
            return cached
        }

        try {
            const recipes = await recipeService.getRecipesByCategory(category)
            recipeCache.set(cacheKey, recipes)
            return recipes
        } catch (error) {
            throw error
        }
    }
}

// Performance monitoring
export const performanceMonitor = {
    measureApiCall: async (apiCall, label) => {
        const startTime = performance.now()

        try {
            const result = await apiCall()
            const endTime = performance.now()

            console.log(`API Call [${label}] took ${(endTime - startTime).toFixed(2)}ms`)

            return result
        } catch (error) {
            const endTime = performance.now()
            console.error(`API Call [${label}] failed after ${(endTime - startTime).toFixed(2)}ms:`, error)
            throw error
        }
    }
}

import { recipeService } from './recipeService'
