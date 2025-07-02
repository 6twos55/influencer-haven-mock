import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { FaUserAlt } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import { RenderStars } from "../RenderRating";
interface Feedback {
  name: string;
  picture: string;
  kind: string;
  feedback: string;
  rating: number;
}

export default function FeedbackCard({
  name,
  picture,
  kind,
  feedback,
  rating,
}: Feedback) {
  return (
    <div className="max-w-[240px] sm:max-w-[300px] md:max-w-[400px] flex-shrink-0 mr-3 sm:mr-8">
      <section className="flex gap-2 sm:gap-4 items-center mb-4 sm:mb-6">
        <Avatar className="h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16">
          <AvatarImage src={picture} />
          <AvatarFallback className="bg-gray-200">
            <FaUserAlt className="text-lg sm:text-xl text-gray-400" />
          </AvatarFallback>
        </Avatar>

        <span className="flex flex-col w-full">
          <div className="flex items-center justify-between">
            <h6 className="text-sm sm:text-base font-bold text-white">
              {name}
            </h6>
            {/* <span className="flex gap-[2px] items-center">
              {Array(rating)
                .fill(0)
                .map((_, index) => (
                  <FaStar
                    key={index}
                    className="text-[#FBB138] text-[12px] sm:text-sm md:text-base"
                  />
                ))}
            </span> */}
             <RenderStars rating={rating} />
          </div>

          <p className="text-[#e2e1e1] text-xs sm:text-sm">{kind}</p>
        </span>
      </section>

      <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-200 leading-snug">
        {feedback}
      </p>
      
    </div>
  );
}
