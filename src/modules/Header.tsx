import React, { ReactNode } from "react";
import { Button } from "../components/ui/button";

interface HeaderProps {
  label: string;
  paragraph?: string;
  labelButton?: string;
  labelButtonAction?: () => void;
  rightDisplay?: ReactNode;
}

const Header = ({
  label,
  paragraph,
  labelButton,
  labelButtonAction,
  rightDisplay,
}: HeaderProps) => {
  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between">
        <div className="flex md:gap-1 items-baseline">
          <span className="lg:text-[2rem] text-[1.2rem] font-medium ">
            {label}
          </span>
          {labelButton && (
            <Button
              onClick={labelButtonAction}
              className="text-[#888] text-[12px] md:text-[14px]"
              variant="link"
            >
              {labelButton}
            </Button>
          )}
        </div>

        {rightDisplay && <>{rightDisplay}</>}
      </div>
      <p className="text-[13px] pt-2">{paragraph}</p>
    </div>
  );
};

export default Header;
