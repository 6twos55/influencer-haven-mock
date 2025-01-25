import React, { useState, useEffect, ChangeEvent } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import btc from "../../../../public/blonderedshirt.png";
import Image from "next/image";
import { PiPencilSimple } from "react-icons/pi";
import Input from "@/modules/Input";
import { categories } from "@/pageComponent/onboarding/components/ListExport";
import instagram from "../../../../public/icons-instagram.svg";
import youtube from "../../../../public/icons-youtube.svg";
import tiktoc from "../../../../public/icons-tiktok.svg";
import twitterx from "../../../../public/icons-twitterx.svg";
import apiRequest from "../../../../utils/apiRequest";
import { useToast } from "@/hooks/use-toast";
import { LoaderCircle } from "lucide-react";

interface UserDataProps {
  initial_username?: string;
  initial_firstName?: string;
  initial_lastName?: string;
  initial_description?: string;
  initial_avatar?: string | null;
  initial_backdrop?: string | null;
  onClose: () => void;
}

interface Platform {
  name: string;
  icon: string;
}
const EditProfile = ({
  initial_username = "",
  initial_firstName = "",
  initial_lastName = "",
  initial_description = "",
  initial_avatar,
  initial_backdrop,
  onClose,
}: UserDataProps) => {
  const [username, setUsername] = useState(initial_username);
  const [firstName, setFirstName] = useState(initial_firstName);
  const [lastName, setLastName] = useState(initial_lastName);
  const [description, setDescription] = useState(initial_description);
  const [avatar, setAvatar] = useState(initial_avatar);
  const [backdrop, setBackdrop] = useState(initial_backdrop);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("Crypto");
  const [loading, setLoading] = useState(false);
  const [avatarLoading, setAvatarLoading] = useState(false);
  const [backdropLoading, setBackdropLoading] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const [open, setOpen] = useState(false);

  const { toast } = useToast();

  useEffect(() => {
    if (
      username !== initial_username ||
      firstName !== initial_firstName ||
      lastName !== initial_lastName ||
      description !== initial_description ||
      avatar !== initial_avatar ||
      backdrop !== initial_backdrop
    ) {
      setIsDirty(true);
    } else {
      setIsDirty(false);
    }
  }, [
    username,
    initial_username,
    firstName,
    initial_firstName,
    lastName,
    initial_lastName,
    description,
    initial_description,
    avatar,
    initial_avatar,
    backdrop,
    initial_backdrop,
  ]);

  const handleSave = async () => {
    setLoading(true);

    try {
      const payload = {
        username: username?.trim(),
        firstName: firstName?.trim(),
        lastName: lastName?.trim(),
        description: description?.trim(),
        avatar: avatar,
        backdrop: backdrop,
      };
      const response = await apiRequest("PATCH", "/user", payload);
      if (response.success) {
        toast({
          title: "Success",
          description: "Profile updated successfully!",
        });
        onClose();
        setOpen(false);
      } else {
        toast({
          title: "Error",
          description: "Failed to update Profile, Try again later",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred while updating Profile.",
      });
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };

  const toggleCategory = (categoryName: string) => {
    if (categoryName === "Crypto") {
      setSelectedCategory(categoryName);
    }
  };

  const handleImageChange = (
    e: ChangeEvent<HTMLInputElement>,
    type: "avatar" | "backdrop"
  ) => {
    const file = e.target.files?.[0];

    if (file) {
      const reader = new FileReader();
      type === "avatar" ? setAvatarLoading(true) : setBackdropLoading(true);

      reader.onload = async () => {
        const base64String = reader.result as string;

        if (type === "avatar") {
          setAvatar(base64String);
        } else if (type === "backdrop") {
          setBackdrop(base64String);
        }

        const payload = { image: base64String };

        try {
          const res = await apiRequest("POST", "/upload/image", payload);

          if (res.success) {
            const newPayload =
              type === "avatar" ? { avatar: res.data } : { backdrop: res.data };

            const response = await apiRequest("PATCH", "/user", newPayload);
            if (response.success) {
              toast({
                description: "Uploaded ✅",
              });
            }
          }
        } catch (error) {
          toast({
            title: "Error",
            description: `Failed to upload image, ${error}`,
          });
        } finally {
          type === "avatar"
            ? setAvatarLoading(false)
            : setBackdropLoading(false);
        }
      };

      reader.readAsDataURL(file);
    } else {
      toast({
        description: "No file selected",
      });
    }
  };

  const platforms: Platform[] = [
    { name: "Youtube", icon: youtube },
    { name: "Instagram", icon: instagram },
    { name: "X (Twitter)", icon: twitterx },
    { name: "Tiktok", icon: tiktoc },
  ];
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <Button variant="outline">Edit Profile</Button>
      </DialogTrigger>
      <DialogContent className="md:h-[80vh] h-[100dvh] md:max-w-[90%] lg:max-w-[60%] max-h-[100dvh] md:max-h-[80vh]">
        <DialogHeader>
          <DialogTitle>Edit Profile</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 overflow-y-auto">
          <div className="relative flex justify-center items-center ">
            {backdropLoading ? (
              <div className="rounded-lg w-full h-[18vh] flex items-center justify-center bg-[#D9D9D9] dark:bg-[#13141E]">
                <LoaderCircle className="animate-spin" />
              </div>
            ) : (
              <Image
                src={backdrop || ""}
                height={1000}
                alt="Banner"
                width={1000}
                className="rounded-lg w-full object-cover h-[18vh] bg-[#D9D9D9] dark:bg-[#13141E]"
              />
            )}
            <div className="absolute top-2 left-2 text-white bg-[#0000003d] px-2 py-[2px] text-[13px] rounded-full">
              Edit your banner
            </div>
            <div className="p-2 dark:border dark:border-[#cccccc25] cursor-pointer rounded-full bg-[#D9D9D9] dark:bg-[#13141E] absolute right-2 top-2 w-fit">
              <input
                type="file"
                accept="image/jpeg,image/png,image/gif,image/webp,image/jpg"
                className="hidden"
                id="backdropUpload"
                onChange={(e) => handleImageChange(e, "backdrop")}
              />
              <label htmlFor="backdropUpload" className="cursor-pointer">
                <PiPencilSimple />
              </label>
            </div>
          </div>

          <div className="flex items-center -mt-10 justify-center">
            <div className="relative w-fit">
              {avatarLoading ? (
                <div className="h-[5rem] w-[5rem] rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                  <LoaderCircle className="animate-spin" />
                </div>
              ) : (
                <Image
                  src={avatar || "/Profile_avatar_placeholder.png"}
                  height={1000}
                  width={1000}
                  className="h-[5rem] w-[5rem] object-cover rounded-full border-4 border-white dark:border-[#13141E]"
                  alt="Profile"
                />
              )}

              <div className="p-2 shadow-lg dark:border dark:border-[#cccccc25] cursor-pointer rounded-full bg-[#D9D9D9] dark:bg-[#13141E] absolute right-0 top-0 w-fit">
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/gif,image/webp,image/jpg"
                  className="hidden"
                  id="avatarUpload"
                  onChange={(e) => handleImageChange(e, "avatar")}
                />
                <label htmlFor="avatarUpload" className="cursor-pointer">
                  <PiPencilSimple />
                </label>
              </div>
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-2">
            <div className="text-[14px] font-medium">Username</div>
            <Input
              name="username"
              value={username}
              onChange={(e) => {
                const inputValue = e.target.value;
                if (!inputValue.startsWith("@")) {
                  setUsername(inputValue);
                } else {
                  setUsername(inputValue.slice(1));
                }
              }}
              placeholder="e.g @username"
            />
          </div>

          <div className="flex gap-3 flex-1 flex-col md:flex-row">
            <div className="flex flex-1 flex-col gap-2">
              <div className="text-[14px] font-medium">First Name</div>
              <Input
                name="firstName"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="e.g John"
                disabled
              />
            </div>

            <div className="flex flex-1 flex-col gap-2">
              <div className="text-[14px] font-medium">Last Name</div>
              <Input
                name="lastName"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="e.g Doe"
                disabled
              />
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-2">
            <div className="text-[14px] font-medium">Description</div>
            <textarea
              name="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="rounded-lg bg-transparent outline-none w-full p-2 md:p-4 text-[16px] border border-[#BCBCBC] dark:border-[#888]"
              placeholder="Tell us who you are, what you do and how you do it."
            />
          </div>

          {/* <div className="flex flex-1 flex-col gap-2">
            <div className="text-[14px] font-medium">Choose Platform</div>
            <div className="flex gap-2 flex-col md:flex-row md:flex-wrap">
              {platforms.map((item, index) => (
                <div
                  key={index}
                  className={`rounded-lg p-2 cursor-pointer px-2.5 flex-1 md:flex-none md:w-[250px] relative border flex items-center justify-between ${
                    selectedPlatforms.includes(item.name)
                      ? "border-[#BCBCBC] dark:border-primary"
                      : "border-[#BCBCBC] py-3 dark:border-[#888]"
                  }`}
                  onClick={() => {
                    setSelectedPlatforms((prev) =>
                      prev.includes(item.name)
                        ? prev.filter((name) => name !== item.name)
                        : [...prev, item.name]
                    );
                  }}
                >
                  <div className="flex items-center gap-2">
                    <Image
                      src={item.icon}
                      height={1000}
                      width={1000}
                      className="h-[25px] w-[25px] object-cover"
                      alt={item.name}
                    />
                    <span className="text-[14px]">{item.name}</span>
                  </div>
                  {selectedPlatforms.includes(item.name) ? (
                    <div className="text-[14px] text-primary">Selected</div>
                  ) : (
                    <div className="text-[14px] text-primary">Select</div>
                  )}
                </div>
              ))}
            </div>
          </div> */}

          {/* <div className="flex flex-1 flex-col gap-2">
            <div className="text-[14px] font-medium">Choose Categories</div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => {
                const isSelected = selectedCategory.includes(category.name);
                const isCrypto = category.name === "Crypto";

                return (
                  <div
                    key={category.id}
                    onClick={() => toggleCategory(category.name)}
                    className={`flex relative items-center px-[3rem] justify-center border ${
                      isCrypto
                        ? "border-[#BCBCBC] dark:border-primary"
                        : "border-gray-400 dark:border-gray-600 cursor-not-allowed"
                    } rounded-lg p-3 ${
                      isCrypto ? "cursor-pointer" : "opacity-50"
                    } lg:hover:bg-[#f9f0ffb2] dark:lg:hover:bg-[#27212eb2] ${
                      isSelected && isCrypto
                        ? "bg-[#f9f0ffb2] dark:bg-[#27212eb2]"
                        : ""
                    }`}
                  >
                    {category.name}

                    <div
                      className={`transition absolute top-0 right-0 p-[5px] rounded-bl-lg rounded-tr-[7px] ${
                        isSelected
                          ? "bg-primary flex"
                          : !isCrypto
                          ? "bg-gray-500 flex"
                          : "hidden"
                      }`}
                    >
                      {isCrypto ? (
                        <PiCheck color="white" size={10} />
                      ) : (
                        <PiLock color="white" size={10} />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div> */}
        </div>
        <DialogFooter className="md:flex md:justify-end ">
          <DialogClose asChild>
            <Button variant="ghost">Cancel</Button>
          </DialogClose>
          <Button onClick={handleSave} disabled={!isDirty || loading}>
            {loading ? (
              <>
                <LoaderCircle className="animate-spin mr-2" /> Saving...
              </>
            ) : (
              "Save"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EditProfile;
