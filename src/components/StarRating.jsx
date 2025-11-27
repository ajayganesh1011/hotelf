export default function StarRating({ rating }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, idx) => (
        <span
          key={idx}
          className={idx < rating ? "text-yellow-500 text-xl" : "text-gray-400 text-xl"}
        >
          ★
        </span>
      ))}
    </div>
  );
}
