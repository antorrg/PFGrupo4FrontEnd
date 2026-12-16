import { StarIcon } from "@heroicons/react/24/solid";

const Stars = ({ setRating, rating, ratingErrors, setRatingErrors }) => {
  const starValues = [1, 2, 3, 4, 5];

  const handleStarClick = (starValue) => {
    setRatingErrors("");
    setRating(starValue);
  };

  return (
    <div className="text-center">
      <div className="flex h-fit">
        {starValues.map((starValue) => (
          <span
            key={starValue}
            className={`cursor-pointer ${
              starValue <= rating ? "text-yellow-500" : "text-gray-400"
            }`}
            onClick={() => handleStarClick(starValue)}
          >
            <StarIcon className="w-7 h-7" />
          </span>
        ))}
      </div>
      <p className="text-xs text-danger">{ratingErrors}</p>
    </div>
  );
};

export default Stars;
