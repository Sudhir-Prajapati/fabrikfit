import React from 'react'
import { Star } from 'lucide-react';
const reviews = [
    {
        name: "Rahul",
        text: "Perfect fitting and premium quality. The heavyweight cotton feel is exactly what I was looking for.",
        stars: 5,
        tag: "Verified Buyer"
    },
    {
        name: "Sneha",
        text: "Fast delivery and amazing collection. The oversized fit is actually oversized, not just big. Love it!",
        stars: 5,
        tag: "Verified Buyer"
    },
    {
        name: "Aman",
        text: "Best streetwear brand vibe🔥. Finally a brand that understands urban aesthetics without overpricing.",
        stars: 5,
        tag: "Top Contributor"
    }
];

const Reviews = () => {
    return (
        <>
            <section className="py-24 bg-gray-50/50 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4">

                    {/* Section Header */}
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-black text-gray-900 uppercase tracking-tighter">
                            What Customers <span className="text-indigo-600">Say</span>
                        </h2>
                        <div className="h-1.5 w-12 bg-indigo-600 mx-auto mt-4 rounded-full"></div>
                    </div>

                    {/* Reviews Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {reviews.map((review, index) => (
                            <div
                                key={index}
                                className="group relative bg-white p-8 rounded-3xl shadow-sm border border-gray-100 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
                            >
                                {/* Star Rating */}
                                <div className="flex gap-1 mb-6">
                                    {[...Array(review.stars)].map((_, i) => (
                                        <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
                                    ))}
                                </div>

                                {/* Review Text */}
                                <p className="text-gray-700 text-lg leading-relaxed italic mb-8">
                                    “{review.text}”
                                </p>

                                {/* Divider */}
                                <div className="w-full h-px bg-gray-100 mb-6"></div>

                                {/* Author Info */}
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h4 className="font-bold text-gray-900 text-lg">— {review.name}</h4>
                                        <span className="text-xs font-bold text-indigo-500 uppercase tracking-widest">
                                            {review.tag}
                                        </span>
                                    </div>

                                    {/* Visual Accent */}
                                    <div className="bg-indigo-50 p-3 rounded-full group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                                        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 7.55228 14.017 7V5C14.017 4.44772 14.4647 4 15.017 4H19.017C20.6739 4 22.017 5.34315 22.017 7V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM4.017 21L4.017 18C4.017 16.8954 4.91243 16 6.017 16H9.017C9.56928 16 10.017 15.5523 10.017 15V9C10.017 8.44772 9.56928 8 9.017 8H5.017C4.46472 8 4.017 7.55228 4.017 7V5C4.017 4.44772 4.46472 4 5.017 4H9.017C10.6739 4 12.017 5.34315 12.017 7V15C12.017 18.3137 9.33072 21 6.017 21H4.017Z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

        </>
    )
}

export default Reviews
