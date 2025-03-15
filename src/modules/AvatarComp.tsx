import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { IoPersonSharp } from "react-icons/io5";

interface AvatarCompProps {
  avatar?: string;
  className?: string;
  isActive?: boolean;
  isShowActiveWord?: boolean;
}

const AvatarComp = ({
  avatar,
  className = "h-8 w-8 border",
  isActive = false,
  isShowActiveWord = false,
}: AvatarCompProps) => {
  return (
    <div className="relative w-fit h-fit">
      {isActive && (
        <div
          className={`absolute border top-0 right-0 p-1 z-10  rounded-full bg-[#1b7b0c]  ${
            isShowActiveWord && "px-2 py-0 text-white text-[10px]"
          }`}
        >
          {isShowActiveWord && "Active"}
        </div>
      )}
      <Avatar className={`${className}`}>
        <AvatarImage src={avatar} className="object-cover" />
        <AvatarFallback className="bg-gray-200">
          <IoPersonSharp className="text-lg sm:text-xl text-gray-400" />
        </AvatarFallback>
      </Avatar>
    </div>
  );
};

export default AvatarComp;
