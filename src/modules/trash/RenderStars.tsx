import { FaRegStar, FaStar, FaStarHalfAlt } from "react-icons/fa";

export default function RenderStars(rating: number) {
  const fullStars = Math.floor(rating); // Full stars
  const hasHalfStar = rating % 1 !== 0; // Check if there's a half star
  const emptyStars = Math.floor(5 - rating); // Outlined stars

  return (
    <>
      {/* Full stars */}
      {Array(fullStars)
        .fill(0)
        .map((_, index) => (
          <FaStar key={`full-star-${index}`}/>
        ))}

      {/* Half star */}
      {hasHalfStar && <FaStarHalfAlt />}

      {/* Empty stars */}
      {Array(emptyStars)
        .fill(0)
        .map((_, index) => (
          <FaRegStar key={`empty-star-${index}`}/>
        ))}
    </>
  );
};