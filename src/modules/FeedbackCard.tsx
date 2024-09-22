import { Avatar, AvatarFallback, AvatarImage } from "@/modules/avatar";
import { BsFilePerson } from "react-icons/bs";
import { FaImage, FaPortrait, FaRegImage, FaUser } from "react-icons/fa";
import { FiImage } from "react-icons/fi";
import { MdOutlinePortrait } from "react-icons/md";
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
    <div className="bg-white p-6 pb-10 pr-7 rounded-xl">
      <span className="flex gap-[10px] items-center mb-6">
        <Avatar className="h-16 w-16">
          <AvatarImage src={picture} />
          <AvatarFallback className="bg-gray-200"><FaUserAlt className="text-xl text-gray-400" /></AvatarFallback>
        </Avatar>

        <span className="flex flex-col">
          <h6 className="text-[15px] font-bold leading-snug">{name}</h6>
          <p className="text-gray-400 leading-snug">{kind}</p>
        </span>
      </span>

      <p>{feedback}</p>
    </div>
  );
}
