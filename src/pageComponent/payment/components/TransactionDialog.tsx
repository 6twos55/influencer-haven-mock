"use client";

import { useState } from "react";
import {
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { PiCheck, PiCopy } from "react-icons/pi";

const TransactionDialog = () => {
  const [isAddressCopied, setIsAddressCopied] = useState(false);
  const { toast } = useToast();

  const handleAddressCopy = (text: string | number | null) => {
    if (!text) {
      toast({
        description: "No text to copy!",
      });
      return;
    }

    navigator.clipboard
      .writeText(String(text))
      .then(() => {
        toast({
          description: `Copied to clipboard`,
        });
        setIsAddressCopied(true);
        setTimeout(() => {
          setIsAddressCopied(false);
        }, 2000);
      })
      .catch((err) => {
        toast({
          description: "Failed to copy text",
        });
      });
  };

  return (
    <DialogContent className="max-w-full sm:max-w-xl md:max-w-2xl lg:max-w-3xl py-3 sm:py-6 px-4 xs:px-7 sm:px-9 md:px-12 sm:!rounded-3xl">
      <DialogTitle className="text-center text-lg sm:text-xl md:text-2xl">
        Transaction Details
      </DialogTitle>

      <section className="flex flex-col gap-3 sm:gap-6 text-[18px] md:text-[20px] my-2 sm:my-4">
        <div className="flex flex-col gap-2 items-center">
          <h2 className="font-semibold text-[36px] md:text-[40px]">+$90.89</h2>
          <span className="px-3 py-1.5 rounded-2xl font-semibold text-green-600 bg-green-100 dark:bg-green-300 text-[15px] sm:text-base">
            Finalized
          </span>
        </div>

        <div className="flex flex-col gap-1">
          <p className="text-gray-700 dark:text-gray-400 text-[13px] sm:text-[15px]">Receiver</p>
          <span className="flex gap-1 justify-between">
            <p className="font-semibold">Jet Yinka</p>
            <p className="text-gray-700 dark:text-gray-400 break-all">Lydjdkff.....ieiofj5i</p>
          </span>
        </div>
      </section>

      <section className="flex flex-col gap-2 border border-gray-400 rounded-xl py-2 sm:py-3 px-4 sm:px-5 text-base md:text-[18px] mb-4">
        <span className="flex flex-col justify-between border-b border-gray-400 gap-1 pb-2.5">
          <p className="text-gray-700 dark:text-gray-400 text-[13px] sm:text-[15px]">Slot</p>
          <p className="font-semibold">3499087</p>
        </span>

        <div className="flex flex-col gap-1 border-b border-gray-400 pb-2.5">
          <p className="text-gray-700 dark:text-gray-400 text-[13px] sm:text-[15px]">Signature</p>
          <span className="flex gap-1 justify-between">
            <p className="font-semibold break-all">
              0dafffkkdjldksdkdjflkdjfldjfldlfkdlfkdfhjkjkjk
            </p>
            
            <div
              onClick={() => {
                handleAddressCopy("33i9ofdjfkdflkdfjdkfdfkjdlfkjoifdfdf8dfdhfdh");
              }}
              className="cursor-pointer p-2 bg-[#f5f5f5] dark:bg-[#363636ac] rounded-lg hover:bg-[#e5e5e5]"
            >
              {isAddressCopied ? <PiCheck /> : <PiCopy />}
            </div>
          </span>
        </div>

        <span className="flex flex-col justify-between gap-1">
          <p className="text-gray-700 dark:text-gray-400 text-[13px] sm:text-[15px]">Date</p>
          <p className="font-semibold">Mar 29, 2025 12:43:45 PM</p>
        </span>
      </section>
    </DialogContent>
  );
};

export default TransactionDialog;
