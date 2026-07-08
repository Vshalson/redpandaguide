interface StarRatingProps {
  label: string;
  stars: number;
  max?: number;
}

export function StarRating({ label, stars, max = 5 }: StarRatingProps) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-stone/50">
      <span className="text-sm text-charcoal">{label}</span>
      <span className="text-sm text-teal tracking-widest">
        {"★".repeat(stars)}{"☆".repeat(max - stars)}
      </span>
    </div>
  );
}
