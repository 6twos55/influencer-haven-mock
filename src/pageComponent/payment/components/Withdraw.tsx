"use client";

import React, { FormEvent, useEffect, useState } from "react";
import { DialogClose, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Select } from "antd";
import { coinOptions } from "@/pageComponent/onboarding/components/ListExport";
import { CoinOption } from "../../../../utils/type";
import Input from "@/modules/Input";
import apiRequest from "../../../../utils/apiRequest";
import { useGlobalState } from "@/modules/GlobalState";
import { LoaderCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import CurrencyTransfer from "./CurrencyTransfer";

interface WithdrawDialogProps {
  isWithdrawOpen: boolean;
}

const WithdrawDialog = ({ isWithdrawOpen }: WithdrawDialogProps) => {
  const { fetchUserData } = useGlobalState();

  const { toast } = useToast();

  const handleSelectCoin = (value: string) => {
    const selected =
      coinOptions.find((coin) => coin.value === value) || coinOptions[0];
    setSelectedCoin(selected);
  };

  const [selectedCoin, setSelectedCoin] = useState<CoinOption | null>(
    coinOptions[4]
  );
  const [amount, setAmount] = useState<number>(0);
  const [address, setAddress] = useState<string>("");
  const [success, setSuccess] = useState(true);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({amount: 0, recipient: ""});

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    setLoading(true);

    const payload = {
      recipientAddress: address,
      amount: amount,
    };

    apiRequest("POST", "/solana/send", payload)
      .then((res) => {
        if (res.success) {
          setSuccess(true);
          setData({amount: res.data.amount, recipient: res.data.recipient});

        } else {
          toast({
            title: "Error",
            description:
              "Withdrawal failed. Confirm wallet address or look for better internet connection.",
            variant: "destructive",
          });
        }
      })
      .catch(() => {
        toast({
          title: "Error",
          description:
            "An unexpected error occurred. Please try again after a few minutes.",
          variant: "destructive",
        });
      })
      .finally(() => {
        setLoading(false);
        setAmount(0);
        setAddress("");
      });

    await fetchUserData();
  };

  useEffect(() => {
    if(!isWithdrawOpen) {
      setSuccess(false);
      setData({amount: 0, recipient: ""});
    };

  }, [isWithdrawOpen])

  return (
    <DialogContent className="max-w-full sm:max-w-xl md:max-w-2xl lg:max-w-2xl py-3 sm:py-6 px-4 xs:px-7 sm:px-9 md:px-12 sm:!rounded-3xl">
      <DialogTitle />

      {success ? (
        <CurrencyTransfer data={data} />
      ) : (
        <form
          onSubmit={(e) => handleSubmit(e)}
          className="flex flex-col gap-8 w-full"
        >
          <header>
            <h1 className="font-bold text-lg sm:text-xl text-center">
              Enter details for withdrawal
            </h1>
          </header>

          <div className="flex flex-col gap-10 w-full">
            <div className="flex flex-col gap-10 items-center">
              <Input
                placeholder="Enter amount"
                type="number"
                min={1}
                required
                value={amount}
                onChange={(e) => setAmount(parseInt(e.target.value))}
              />

              <div className="w-full">
                <Select
                  className="w-full custom-select"
                  showSearch
                  placeholder="Select a crypto coin"
                  filterOption={(input, option) =>
                    (option?.labelText ?? "")
                      .toLowerCase()
                      .includes(input.toLowerCase())
                  }
                  options={coinOptions}
                  onChange={handleSelectCoin}
                  defaultValue={coinOptions[4].value}
                  disabled
                />
              </div>

              <Input
                placeholder="Enter address"
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="mt-10"
              />
            </div>
          </div>

          <Button
            className="py-5 sm:py-[1.5rem] text-sm sm:text-base font-semibold"
            type="submit"
            disabled={loading}
          >
            {loading ? <LoaderCircle className="animate-spin" /> : "Confirm"}
          </Button>
        </form>
      )}
    </DialogContent>
  );
};

export default WithdrawDialog;
