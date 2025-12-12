// src/components/ui/card.tsx
import React from "react";

type CardProps = {
  title?: string;
  children?: React.ReactNode;
  image?: string;
  className?: string;
};

export default function Card({ title, children, image, className = "" }: CardProps) {
  return (
    <article className={`bg-gradient-to-br from-white/3 to-white/2 rounded-2xl border border-white/6 p-4 ${className}`}>
      {image && (
        <div className="w-full h-44 rounded-xl overflow-hidden bg-neutral-800">
          <img src={image} alt={title ?? "card image"} className="w-full h-full object-cover" />
        </div>
      )}

      {title && <h3 className="mt-4 text-lg font-semibold">{title}</h3>}
      <div className="mt-2 text-neutral-300 text-sm">{children}</div>
    </article>
  );
}
