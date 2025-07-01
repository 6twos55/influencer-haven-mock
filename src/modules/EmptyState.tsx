import React from "react";

interface EmptyStateProps {
  button?: React.ReactNode;
  icon: React.ReactNode;
  header: string;
  paragraph: string;
  height?: "fit" | "50" | "70" | "100"; 
}

const EmptyState = ({ button, icon, header, paragraph, height = "70" }: EmptyStateProps) => {
  const heightClasses = {
    fit: "h-fit py-8",
    "50": "h-[50vh]",
    "70": "h-[70vh]",
    "100": "h-[100vh]",
  };

  return (
    <div className={`flex w-full flex-1 text-center items-center justify-center flex-col gap-2 ${heightClasses[height]}`}>
      <div className="p-2 rounded-full dark:bg-[#5555557a] bg-[#b6b6b67a]">{icon}</div>

      <h2 className="font-medium">{header}</h2>
      <p className="text-[#888] dark:text-[#b2b5b8] font-light">{paragraph}</p>

      {button}
    </div>
  );
};

export default EmptyState;
