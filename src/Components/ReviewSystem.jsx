import React, { useState, useContext } from 'react'
import { recipeContext } from '../../Context/RecipeContext'
import Modal from '../ui/Modal'
import Toast from '../ui/Toast'

const ReviewSystem = ({ recipeId, currentRating }) => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [userRating, setUserRating] = useState(0)
    const [hoverRating, setHoverRating] = useState(0)
    const [comment, setComment] = useState('')
    const [reviews, setReviews] = useState([])
    const [showToast, setShowToast] = useState(false)

    const handleSubmitReview = (e) => {
        e.preventDefault()
        if (userRating === 0) return

        const newReview = {
            id: Date.now(),
            rating: userRating,
            comment: comment.trim(),
            author: 'Anonymous User',
            date: new Date().toLocaleDateString(),
            helpful: 0
        }

        setReviews(prev => [newReview, ...prev])
        setIsModalOpen(false)
        setUserRating(0)
        setComment('')
        setShowToast(true)
    }

    const StarRating = ({ rating, onRatingChange, readonly = false, size = 'md' }) => {
        const sizeClasses = {
            sm: 'w-4 h-4',
            md: 'w-5 h-5',
            lg: 'w-6 h-6'
        }

        return (
            <div className="flex items-center space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        key={star}
                        type="button"
                        disabled={readonly}
                        className={`${sizeClasses[size]} transition-colors ${readonly ? 'cursor-default' : 'cursor-pointer hover:scale-110'}`}
                        onClick={() => !readonly && onRatingChange && onRatingChange(star)}
                        onMouseEnter={() => !readonly && setHoverRating(star)}
                        onMouseLeave={() => !readonly && setHoverRating(0)}
                    >
                        <svg
                            className={`w-full h-full ${star <= (hoverRating || rating)
                                    ? 'text-yellow-400 fill-current'
                                    : 'text-gray-300'
                                }`}
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                            />
                        </svg>
                    </button>
                ))}
                {readonly && (
                    <span className="ml-2 text-sm text-gray-600">({rating}/5)</span>
                )}
            </div>
        )
    }

    return (
        <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-900">Reviews & Ratings</h3>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors"
                >
                    Write Review
                </button>
            </div>

            <div className="flex items-center space-x-4 mb-6">
                <div className="text-center">
                    <div className="text-3xl font-bold text-gray-900">{currentRating}</div>
                    <StarRating rating={parseFloat(currentRating)} readonly size="sm" />
                    <div className="text-sm text-gray-600 mt-1">{reviews.length} reviews</div>
                </div>
            </div>

            {/* Reviews List */}
            <div className="space-y-4">
                {reviews.length > 0 ? (
                    reviews.map((review) => (
                        <div key={review.id} className="border-b border-gray-200 pb-4 last:border-b-0">
                            <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center space-x-2">
                                    <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                                        <span className="text-emerald-600 font-medium text-sm">
                                            {review.author.charAt(0)}
                                        </span>
                                    </div>
                                    <div>
                                        <div className="font-medium text-gray-900">{review.author}</div>
                                        <div className="text-sm text-gray-600">{review.date}</div>
                                    </div>
                                </div>
                                <StarRating rating={review.rating} readonly size="sm" />
                            </div>
                            {review.comment && (
                                <p className="text-gray-700 mb-2">{review.comment}</p>
                            )}
                            <button className="text-sm text-gray-500 hover:text-gray-700">
                                👍 Helpful ({review.helpful})
                            </button>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-8 text-gray-500">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                            </svg>
                        </div>
                        <p>No reviews yet. Be the first to share your experience!</p>
                    </div>
                )}
            </div>

            {/* Review Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Write a Review"
            >
                <form onSubmit={handleSubmitReview} className="p-6">
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Your Rating
                        </label>
                        <StarRating
                            rating={userRating}
                            onRatingChange={setUserRating}
                            size="lg"
                        />
                    </div>

                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Your Review (Optional)
                        </label>
                        <textarea
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
                            rows="4"
                            placeholder="Share your cooking experience..."
                        />
                    </div>

                    <div className="flex space-x-3">
                        <button
                            type="submit"
                            disabled={userRating === 0}
                            className="flex-1 bg-emerald-600 text-white py-2 px-4 rounded-lg hover:bg-emerald-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                        >
                            Submit Review
                        </button>
                        <button
                            type="button"
                            onClick={() => setIsModalOpen(false)}
                            className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </Modal>

            {/* Toast Notification */}
            {showToast && (
                <Toast
                    message="Review submitted successfully!"
                    type="success"
                    onClose={() => setShowToast(false)}
                />
            )}
        </div>
    )
}

export default ReviewSystem
