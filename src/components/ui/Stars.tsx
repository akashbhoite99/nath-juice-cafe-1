import { StarIcon } from "./Icons";

/** Five stars, `rating` of them filled. Screen readers hear "4 out of 5 stars". */
export default function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 text-sunshine" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <StarIcon key={n} filled={n <= rating} />
      ))}
    </div>
  );
}
