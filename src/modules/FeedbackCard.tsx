import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { FaUserAlt } from "react-icons/fa";

interface Feedback {
  name: string;
  picture: string;
  kind: string;
  feedback: string;
}

export default function FeedbackCard({
  name,
  picture,
  kind,
  feedback,
}: Feedback) {
  return (
    <div className="bg-white p-3 sm:p-4 md:p-6 pb-6 md:pb-12 rounded-xl max-w-[260px] sm:max-w-[320px] md:max-w-[435px] flex-shrink-0 mr-3 sm:mr-4">
      <span className="flex gap-2 sm:gap-4 items-center mb-6">
        <Avatar className="h-14 w-14 md:h-16 md:w-16">
          <AvatarImage src={picture} />
          <AvatarFallback className="bg-gray-200">
            <FaUserAlt className="text-xl text-gray-400" />
          </AvatarFallback>
        </Avatar>

        <span className="flex flex-col">
          <h6 className="text-[14px] sm:text-[16px] font-bold leading-relaxed">
            {name}
          </h6>
          <p className="text-gray-400 text-[13px] sm:text-[15px] leading-snug">
            {kind}
          </p>
        </span>
      </span>

      <p className="text-[13px] sm:text-[15px] md:text-[16px] text-gray-600">
        {feedback}
      </p>
    </div>
  );
}
