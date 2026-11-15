import { useState } from "react";

export default function ProductImage({ product, className = "" }) {
  const [imageFailed, setImageFailed] = useState(false);

  const imageSrc = product.image
    ? `data:image/jpeg;base64,${product.image}`
    : "";

  const initial = product.name?.trim().charAt(0).toUpperCase() || "?";

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {imageSrc && !imageFailed ? (
        <img
          src={imageSrc}
          alt={product.name}
          loading="lazy"
          onError={() => setImageFailed(true)}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <span className="flex h-full w-full items-center justify-center font-display text-7xl text-emerald-900/20">
          {initial}
        </span>
      )}
    </div>
  );
}
