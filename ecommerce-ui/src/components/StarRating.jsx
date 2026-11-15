import { useId } from "react";

export default function StarRating({
  average = 0,
  total = 0,
  compact = false,
}) {
  const uniqueId = useId().replace(/:/g, "");

  const rating = Math.min(5, Math.max(0, Number(average) || 0));
  const totalReviews = Number(total) || 0;

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => {
          const fill = Math.min(1, Math.max(0, rating - (star - 1)));
          const gradientId = `${uniqueId}-star-${star}`;

          return (
            <svg
              key={star}
              viewBox="0 0 24 24"
              className={compact ? "w-4 h-4" : "w-5 h-5"}
              aria-hidden="true"
            >
              <defs>
                <linearGradient id={gradientId}>
                  <stop offset={`${fill * 100}%`} stopColor="#F59E0B" />
                  <stop offset={`${fill * 100}%`} stopColor="#E7E5E4" />
                </linearGradient>
              </defs>

              <path
                d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.5z"
                fill={`url(#${gradientId})`}
              />
            </svg>
          );
        })}
      </div>

      <span className="text-sm font-semibold text-stone-800">
        {rating.toFixed(1)}
      </span>

      {!compact && (
        <span className="text-xs text-stone-500">({totalReviews} ulasan)</span>
      )}
    </div>
  );
}
