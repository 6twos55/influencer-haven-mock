import React from "react";

interface EmptyStateProps {
  button?: React.ReactNode;
  icon: React.ReactNode;
  header: string;
  paragraph: string;
}

const EmptyState = ({ button, icon, header, paragraph }: EmptyStateProps) => {
  return (
    <div className="flex h-[70vh] w-[100%] flex-1 text-center items-center justify-center flex-col gap-2">
      <div className="p-2 rounded-full dark:bg-[#5555557a] bg-[#b6b6b67a]">{icon}</div>

      <h2 className="font-medium">{header}</h2>
      <p className="text-[#888] font-light">{paragraph}</p>

      {button}
    </div>
  );
};

export default EmptyState;
