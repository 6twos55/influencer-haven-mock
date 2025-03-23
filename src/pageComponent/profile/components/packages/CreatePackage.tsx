import React, { useState, ChangeEvent } from "react";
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
import { PiCloudArrowDownLight } from "react-icons/pi";
import { FiInfo } from "react-icons/fi";
import {
  durationOptions,
  platformOptions,
  ValueCategories,
} from "@/pageComponent/onboarding/components/ListExport";
import DynamicDropdown from "@/modules/DynamicDropdown";
import Image from "next/image";
import { LoaderCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { ValidationErrors } from "../../../../../utils/type";
import apiRequest from "../../../../../utils/apiRequest";
import { isValidInput, validateInputs } from "../../../../../utils/validation";
import Textarea from "@/modules/Textarea";
import { useSelector } from "react-redux";
import { RootState } from "@/store";

const CreatePackage = ({ onClose }: { onClose?: () => void }) => {
  const [priceValue, setPriceValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ValidationErrors>({});
  const [description, setDescription] = useState("");
  const [open, setOpen] = useState(false);
  const [packageImage, setPackageImage] = useState<string | null>(null);
  const [packageUpload, setPackageUpload] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedDuration, setSelectedDuration] = useState<number>(0);
  const [imageUploadLoading, setImageUploadLoading] = useState(false);

  const { toast } = useToast();

  const formatCurrency = (inputValue: string) => {
    const numericValue = inputValue.replace(/[^0-9.]/g, "");

    const decimalParts = numericValue.split(".");
    if (decimalParts.length > 1) {
      decimalParts[1] = decimalParts[1].slice(0, 2);
      const limitedValue = decimalParts.join(".");
      return numericValue ? `$${Number(limitedValue).toLocaleString()}` : "";
    }

    return numericValue ? `$${Number(numericValue).toLocaleString()}` : "";
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    setPriceValue(formatCurrency(inputValue));
  };

  const handleImageChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      toast({
        description: "No file selected",
      });
      return;
    }

    setImageUploadLoading(true);

    try {
      const base64String = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });

      const uploadResponse = await apiRequest("POST", "/upload/any", {
        file: base64String,
      });

      if (!uploadResponse.success) {
        throw new Error("Failed to upload image");
      }

      setPackageImage(base64String);
      setPackageUpload(uploadResponse.data);
    } catch (error) {
      toast({
        title: "Error",
        description: `Failed to upload image: ${error}`,
        variant: "destructive",
      });
      setPackageImage(null);
    } finally {
      setImageUploadLoading(false);
    }
  };

  const handleCreatePackage = async () => {
    try {
      const errors = validateInputs({
        priceValue,
        selectedPlatform,
        selectedCategory,
        selectedDuration: selectedDuration.toString(),
        description,
      });
      const requiredFields = [
        "priceValue",
        "selectedPlatform",
        "selectedCategory",
        "selectedDuration",
        "description",
      ];

      if (!isValidInput(errors, requiredFields)) {
        setError(errors);
        return;
      }

      setError({});
      const payload = {
        platform: selectedPlatform,
        category: selectedCategory,
        duration: selectedDuration,
        description: description.trim(),
        price: Number(priceValue.replace("$", "").replace(",", "")),
        display: packageUpload,
      };

      setLoading(true);
      const response = await apiRequest("POST", "/package", payload);

      if (response.success) {
        toast({
          title: "Success",
          description: "Package created successfully!",
        });
        onClose?.();
        setOpen(false);
        setPriceValue("");
        setDescription("");
        setPackageUpload("");
        setPackageImage(null);
        setSelectedPlatform("");
        setSelectedCategory("");
        setSelectedDuration(0);
      } else {
        setOpen(true);
        toast({
          title: "Error",
          description:
            response.message || "Package creation failed. Please try again.",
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

  const userData = useSelector((state: RootState) => state.auth);
  const socialMedia = userData.socialMedia;

  const keyToValueMapping: { [K in keyof typeof socialMedia]: string } = {
    instagram: "Instagram",
    tiktok: "Tiktok",
    twitter: "X",
    youtube: "Youtube",
  };

  const availablePlatforms = platformOptions.filter((option) => {
    const reduxKey = Object.keys(keyToValueMapping).find(
      (key: string) =>
        keyToValueMapping[key as keyof typeof keyToValueMapping] === option.value
    ) as keyof typeof socialMedia;

    return reduxKey && socialMedia[reduxKey] === true;
  });

  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
        variant="outline"
      >
        Create
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="md:h-[80vh] h-[100dvh] md:max-w-[90%] lg:max-w-[70%] max-h-[100dvh] md:max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>Add your content packages</DialogTitle>
            <DialogDescription></DialogDescription>
          </DialogHeader>
          <div className="space-y-4 overflow-y-auto">
            <div className="flex flex-col md:gap-[2rem] gap-[1rem] md:flex-row ">
              <label
                htmlFor="packageDisplayUpload"
                className="md:w-[50%] relative lg:w-[40%] cursor-pointer md:sticky md:top-0 h-[15rem] lg:h-[20rem] border-dashed border border-[#BCBCBC] dark:border-[#888] flex items-center gap-2 justify-center flex-col rounded-lg"
              >
                {imageUploadLoading && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-10 rounded-lg">
                    <LoaderCircle
                      className="text-white animate-spin"
                      size={48}
                    />
                  </div>
                )}

                <span className="text-[10px] absolute px-1.5 py-0.5 bg-[#0000006b] top-2 right-2 rounded-full text-[#fff] z-20">
                  {`Won't be editable when created`}
                </span>

                {packageImage ? (
                  <>
                    <Image
                      src={packageImage}
                      alt="Package Cover"
                      className="object-cover w-[100%] h-[100%] rounded-lg"
                      height={1000}
                      width={1000}
                    />
                  </>
                ) : (
                  <>
                    <div className="bg-[#f9f0ffb2] dark:bg-[#27212eb2] p-2 w-fit text-primary rounded-full">
                      <PiCloudArrowDownLight size={30} />
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="text-[#888] w-fit">
                        Upload a package cover photo
                      </span>
                      <span className="text-[13px] text-[#d1831c]">
                        (Optional)
                      </span>
                    </div>
                  </>
                )}

                <input
                  type="file"
                  accept="image/jpeg,image/png,image/gif,image/webp,image/jpg"
                  className="hidden"
                  id="packageDisplayUpload"
                  onChange={handleImageChange}
                />
              </label>

              <div className="md:w-[60%] w-full flex flex-col gap-[1.3rem] ">
                <div className="flex flex-1 flex-col gap-2 ">
                  <div className="text-[14px] gap-2 flex items-center font-medium">
                    Platform
                    <div className="relative inline-flex items-center group">
                      <FiInfo className="text-lg cursor-pointer text-gray-500 hover:text-gray-700" />
                      <span className="text-[10px] ml-1 px-1.5 py-0.5 bg-[#0000006b] rounded-full text-[#fff] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        {`Won't be editable when created`}
                      </span>
                    </div>
                  </div>
                  <DynamicDropdown
                    options={availablePlatforms}
                    placeholder="Choose an option"
                    onChange={(value) => setSelectedPlatform(value)}
                    error={error.selectedPlatform}
                  />
                </div>

                <div className="flex flex-1  flex-col gap-2 ">
                  <div className="text-[14px] gap-2 flex items-center font-medium">
                    Category
                    <div className="relative inline-flex items-center group">
                      <FiInfo className="text-lg cursor-pointer text-gray-500 hover:text-gray-700" />
                      <span className="text-[10px] ml-1 px-1.5 py-0.5 bg-[#0000006b] rounded-full text-[#fff] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        {`Won't be editable when created`}
                      </span>
                    </div>
                  </div>
                  <DynamicDropdown
                    options={ValueCategories}
                    placeholder="Choose an option"
                    onChange={(value) => setSelectedCategory(value)}
                    disableSelectItem={(value) => value !== "Crypto"}
                    error={error.selectedCategory}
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
                  <div className="text-[14px] gap-2 flex items-center font-medium">
                    Delivery Date
                    <div className="relative inline-flex items-center group">
                      <FiInfo className="text-lg cursor-pointer text-gray-500 hover:text-gray-700" />
                      <span className="text-[10px] ml-1 px-1.5 py-0.5 bg-[#0000006b] rounded-full text-[#fff] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        {`Won't be editable when created`}
                      </span>
                    </div>
                  </div>
                  <DynamicDropdown
                    options={durationOptions}
                    placeholder="Choose an option"
                    onChange={(value) => setSelectedDuration(Number(value))}
                    error={error.selectedDuration}
                  />
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <div className="flex item-center gap-2">
              <DialogClose asChild className="flex-1">
                <Button disabled={loading} variant="ghost">
                  Cancel
                </Button>
              </DialogClose>
              <Button
                onClick={handleCreatePackage}
                className="flex-1"
                disabled={loading}
              >
                {loading ? <LoaderCircle /> : "Create"}
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CreatePackage;
