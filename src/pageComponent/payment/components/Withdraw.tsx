import React from "react";
import { DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const WithdrawDialog = () => {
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
            {/* <QRCode
              value={
                paymentData?.pay_address ?? "u361eVy1WbFp9yeYE2wME2dhCmrp3A2b"
              }
            /> */}
          </div>
        </div>

        <Button className="py-5 sm:py-[1.5rem] text-sm sm:text-base font-semibold">
          Confirm
        </Button>
      </div>
    </DialogContent>
  );
};

export default WithdrawDialog;
