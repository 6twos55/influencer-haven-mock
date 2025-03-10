import React, { useState, useEffect, useCallback } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import Input from "@/modules/Input";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { PiPencilSimple } from "react-icons/pi";
import DynamicDropdown from "@/modules/DynamicDropdown";
import Textarea from "@/modules/Textarea";
import { useToast } from "@/hooks/use-toast";
import { ValidationErrors } from "../../../../../utils/type";
import apiRequest from "../../../../../utils/apiRequest";
import { LoaderCircle } from "lucide-react";
import {
  durationOptions,
  platformOptions,
  ValueCategories,
} from "@/pageComponent/onboarding/components/ListExport";
import { isValidInput, validateInputs } from "../../../../../utils/validation";
import ConfirmPopUp from "@/modules/ConfirmPopUp";
import { PiTrash } from "react-icons/pi";

interface EditPackageProps {
  _id?: string;
  onClose?: () => void;
  initial_price: string;
  initial_description: string;
  initial_image: string;
  initial_platform: string;
  initial_category: string;
  initial_duration: number;
  canEdit?: boolean;
}

const EditPackage = ({
  _id,
  onClose,
  initial_price,
  initial_description,
  initial_image,
  initial_platform,
  initial_category,
  initial_duration,
  canEdit,
}: EditPackageProps) => {
  const formatCurrency = (inputValue: string) => {
    const cleanValue = inputValue.replace(/[,$]/g, "");
    const numericValue = Number(cleanValue).toFixed(2);
    return `$${Number(numericValue).toLocaleString()}`;
  };

  const [priceValue, setPriceValue] = useState(formatCurrency(initial_price));
  const [description, setDescription] = useState(initial_description);
  const [packageImage, setPackageImage] = useState<string | null>(
    initial_image
  );
  const [selectedPlatform, setSelectedPlatform] = useState(initial_platform);
  const [selectedCategory, setSelectedCategory] = useState(initial_category);
  const [selectedDuration, setSelectedDuration] = useState(initial_duration);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [error, setError] = useState<ValidationErrors>({});

  const { toast } = useToast();

  const resetToInitialValues = useCallback(() => {
    setPriceValue(formatCurrency(initial_price));
    setDescription(initial_description);
    setPackageImage(initial_image);
    setSelectedPlatform(initial_platform);
    setSelectedCategory(initial_category);
    setSelectedDuration(initial_duration);
    setError({});
  }, [
    initial_price,
    initial_description,
    initial_image,
    initial_platform,
    initial_category,
    initial_duration,
  ]);

  useEffect(() => {
    if (open) {
      resetToInitialValues();
    }
  }, [open, resetToInitialValues]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    setPriceValue(formatCurrency(inputValue));
  };

  const handleEditPackage = async () => {
    try {
      const errors = validateInputs({
        priceValue,
        description,
      });
      const requiredFields = ["priceValue", "description"];

      if (!isValidInput(errors, requiredFields)) {
        setError(errors);
        return;
      }

      setError({});
      const payload = {
        description: description.trim(),
        price: Number(priceValue.replace("$", "").replace(",", "")),
      };

      setLoading(true);
      const response = await apiRequest("PATCH", `/package/${_id}`, payload);

      if (response.success) {
        toast({
          title: "Success",
          description: "Package updated successfully!",
        });
        onClose?.();
        setOpen(false);
      } else {
        toast({
          title: "Error",
          description:
            response.message || "Package updating failed. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      setDeleteLoading(true);
      const response = await apiRequest("DELETE", `/package/${_id}`);
      if (response.success) {
        toast({
          title: "Success",
          description: "Package deleted successfully!",
        });
        onClose?.();
        setOpen(false);
      } else {
        toast({
          title: "Error",
          description: "Failed to delete package.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred while deleting package.",
        variant: "destructive",
      });
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <>
      <>
        <Button
          onClick={() => setOpen(true)}
          className="p-2 text-white border border-[#cccccc25] cursor-pointer rounded-full bg-[#13141eb6] w-fit"
        >
          <PiPencilSimple />
        </Button>
      </>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="md:h-[80vh] h-[100dvh] md:max-w-[90%] lg:max-w-[80%] max-h-[100dvh] md:max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>Edit your content packages</DialogTitle>
            <DialogDescription></DialogDescription>
          </DialogHeader>
          <div className="space-y-4 overflow-y-auto">
            <div className="flex flex-col md:gap-[2rem] gap-[1rem] md:flex-row ">
              <div className="md:w-[50%] relative lg:w-[40%] md:sticky md:top-0 h-[15rem] lg:h-[20rem] border-dashed border border-[#BCBCBC] dark:border-[#888] flex items-center gap-2 justify-center flex-col rounded-lg">
                <Image
                  src={packageImage || ""}
                  alt="Package Cover"
                  className="object-cover w-[100%] h-[100%] rounded-lg"
                  height={1000}
                  width={1000}
                />

                <span className="text-[10px] absolute px-1.5 py-0.5 bg-[#0000006b] top-2 right-2 rounded-full text-[#fff] ">
                  (Not editable)
                </span>
              </div>

              <div className="md:w-[60%] w-full flex flex-col gap-[1.3rem] ">
                <div className="flex flex-1 flex-col gap-2 ">
                  <div className="text-[14px] font-medium">
                    Platform{" "}
                    <span className="text-[10px] text-[#888]">
                      (Not editable)
                    </span>
                  </div>
                  <DynamicDropdown
                    options={platformOptions}
                    placeholder="Choose an option"
                    value={selectedPlatform}
                    onChange={(value) => setSelectedPlatform(value)}
                    disabled={true}
                  />
                </div>

                <div className="flex flex-1  flex-col gap-2 ">
                  <div className="text-[14px] font-medium">
                    Category{" "}
                    <span className="text-[10px] text-[#888]">
                      (Not editable)
                    </span>
                  </div>
                  <DynamicDropdown
                    options={ValueCategories}
                    placeholder="Choose an option"
                    value={selectedCategory}
                    onChange={(value) => setSelectedCategory(value)}
                    disableSelectItem={(value) => value !== "Crypto"}
                    disabled={true}
                  />
                </div>

                <div className="flex flex-1 flex-col gap-2 ">
                  <div className="text-[14px] font-medium">Description</div>
                  <Textarea
                    placeholder="Package description..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    error={error.description}
                  />
                </div>

                <div className="flex flex-1 flex-col gap-2 ">
                  <div className="text-[14px] font-medium">Price (USD)</div>
                  <Input
                    placeholder="Add pricing"
                    value={priceValue}
                    onChange={handleInputChange}
                    error={error.priceValue}
                  />
                </div>
                <div className="flex flex-1  flex-col gap-2 ">
                  <div className="text-[14px] font-medium">
                    Delivery Date{" "}
                    <span className="text-[10px] text-[#888]">
                      (Not editable)
                    </span>
                  </div>
                  <DynamicDropdown
                    options={durationOptions}
                    placeholder="Choose an option"
                    value={selectedDuration}
                    onChange={(value) => setSelectedDuration(Number(value))}
                    disabled={true}
                  />
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <div className="flex item-center gap-2">
              <ConfirmPopUp
                triggerText={
                  deleteLoading ? (
                    <LoaderCircle />
                  ) : (
                    <>
                      <PiTrash /> Delete
                    </>
                  )
                }
                confirmText="Delete"
                cancelText="Cancel"
                title="Delete package?"
                description="This action cannot be undone. Are you sure you want to delete this package?"
                handleConfirm={handleDelete}
                loading={deleteLoading || loading}
              />
              <DialogClose className="flex-1" asChild>
                <Button disabled={loading || deleteLoading} variant="ghost">
                  Cancel
                </Button>
              </DialogClose>
              {canEdit && (
                <>
                  <Button
                    className="flex-1"
                    onClick={handleEditPackage}
                    disabled={loading || deleteLoading}
                  >
                    {loading ? <LoaderCircle /> : "Save"}
                  </Button>
                </>
              )}
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default EditPackage;
