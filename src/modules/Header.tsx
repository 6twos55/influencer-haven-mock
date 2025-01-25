import React, { ReactNode } from "react";
import { Button } from "../components/ui/button";

interface HeaderProps {
  label: string;
  labelButton?: string;
  labelButtonAction?: () => void;
  rightButtonLabel?: string;
  rightButtonAction?: () => void;
  rightDisplay?: ReactNode;
}

const Header = ({
  label,
  labelButton,
  labelButtonAction,
  rightButtonLabel,
  rightButtonAction,
  rightDisplay,
}: HeaderProps) => {
  return (
    <div className="flex items-center justify-between ">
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
      {rightButtonLabel && (
        <Button onClick={rightButtonAction} variant="ghost">
          {rightButtonLabel}
        </Button>
      )}
      {rightDisplay && <>{rightDisplay}</>}
    </div>
  );
};

export default Header;
