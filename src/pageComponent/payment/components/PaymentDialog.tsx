"use client";

import { DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useState } from "react";
import { PaymentData } from "../../../../utils/type";
import QRCode from "react-qr-code";
import { useToast } from "@/hooks/use-toast";
import { PiCheck, PiCopy } from "react-icons/pi";
import { Button } from "@/components/ui/button";

const PaymentDialog = () => {
  const price = 300;

  const [paymentData, setPaymentData] = useState<PaymentData | null>(null);
  const [isAmountCopied, setIsAmountCopied] = useState(false);
  const [isAddressCopied, setIsAddressCopied] = useState(false);
  const { toast } = useToast();
  const [step, setStep] = useState(1);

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
    <DialogContent className="max-w-full sm:max-w-xl md:max-w-2xl lg:max-w-2xl py-3 sm:py-6 px-4 xs:px-7 sm:px-9 md:px-12 sm:!rounded-3xl">
      <DialogTitle />

      <div className="flex flex-col gap-8 w-full">
        <header>
          <h1 className="font-bold text-lg sm:text-xl text-center">
            Scan QR code or copy address
          </h1>
        </header>

        <div className="flex flex-col gap-10 w-full">
          <div className="flex justify-center items-center">
            <QRCode
              value={
                paymentData?.pay_address ?? "u361eVy1WbFp9yeYE2wME2dhCmrp3A2b"
              }
            />
          </div>

          <span className="flex flex-col mt-4 min-w-0 gap-2">
            <span className="font-medium text-[#5C5C5C]">Address</span>

            <div className="flex items-center w-full gap-5 justify-between">
              <span className="font-semibold flex-1 break-all">
                {paymentData?.pay_address
                  ? `${paymentData.pay_address.slice(
                      0,
                      20
                    )}...${paymentData.pay_address.slice(-5)}`
                  : "u361eVy1WbFp9yeYE2wME2dhCmrp3A2b"}
              </span>

              <div
                onClick={() => {
                  handleAddressCopy(
                    paymentData?.pay_address ??
                      "u361eVy1WbFp9yeYE2wME2dhCmrp3A2b"
                  );
                }}
                className="cursor-pointer p-2 bg-[#f5f5f5] dark:bg-[#363636ac] rounded-lg hover:bg-[#e5e5e5]"
              >
                {isAddressCopied ? <PiCheck /> : <PiCopy />}
              </div>
            </div>
          </span>
        </div>

        <Button className="py-5 sm:py-[1.5rem] text-sm sm:text-base font-semibold">
          Confirm
        </Button>
      </div>
    </DialogContent>
  );
};

export default PaymentDialog;
