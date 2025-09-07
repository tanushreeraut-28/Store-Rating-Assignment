import React, { useMemo } from "react";

const RatingStars = ({ rating }) => {
    const stars = useMemo(() => {
        const starIcons = [];
        for (let i = 1; i <= 5; i++) {
            starIcons.push(
                <svg
                    key={i}
                    className={`w-5 h-5 ${i <= rating ? 'text-yellow-400' : 'text-gray-300'}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.96a1 1 0 00.95.69h4.167c.969 0 1.371 1.24.588 1.81l-3.37 2.45c-.482.35-.674.965-.49 1.547l1.286 3.96a1 1 0 01-1.54 1.12l-3.37-2.45a1 1 0 00-1.175 0l-3.37 2.45a1 1 0 01-1.54-1.12l1.286-3.96a1 1 0 00-.49-1.547l-3.37-2.45c-.783-.57-.381-1.81.588-1.81h4.167a1 1 0 00.95-.69l1.286-3.96z" />
                </svg>
            );
        }
        return starIcons;
    }, [rating]);

    return <div className="flex">{stars}</div>;
};

export default RatingStars;
