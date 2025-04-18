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
import Image from "next/image";
import { PiPencilSimple } from "react-icons/pi";
import Input from "@/modules/Input";
import { LoaderCircle } from "lucide-react";
import apiRequest from "../../../../utils/apiRequest";
import { useToast } from "@/hooks/use-toast";
import { useAppDispatch } from "@/store/hooks";
import { updateUser } from "@/store/slice/authSlice";

interface UserDataProps {
  initial_username?: string;
  initial_firstName?: string;
  initial_lastName?: string;
  initial_description?: string;
  initial_avatar?: string | null;
  initial_backdrop?: string | null;
  onClose: () => void;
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
  const [loading, setLoading] = useState(false);
  const [avatarLoading, setAvatarLoading] = useState(false);
  const [backdropLoading, setBackdropLoading] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const [open, setOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Crypto");

  const { toast } = useToast();
  const dispatch = useAppDispatch();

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
      const payload: Record<string, any> = {};

      if (username.trim() !== initial_username) {
        payload.username = username.trim();
      }
      if (firstName.trim() !== initial_firstName) {
        payload.firstName = firstName.trim();
      }
      if (lastName.trim() !== initial_lastName) {
        payload.lastName = lastName.trim();
      }
      if (description.trim() !== initial_description) {
        payload.description = description.trim();
      }
      if (avatar !== initial_avatar) {
        payload.avatar = avatar;
      }
      if (backdrop !== initial_backdrop) {
        payload.backdrop = backdrop;
      }

      if (Object.keys(payload).length > 0) {
        const response = await apiRequest("PATCH", "/user", payload);
        if (response.success) {
          toast({
            title: "Success",
            description: "Profile updated successfully!",
          });

          const userUpdatePayload: Partial<{
            username: string;
            avatar: string;
            description: string;
            backdrop: string;
            // firstname: string;
            // lastname: string;
          }> = {};
          // if (payload.firstname) userUpdatePayload.firstname = payload.firstname;
          // if (payload.lastname) userUpdatePayload.lastname = payload.lastname;
          if (payload.username) userUpdatePayload.username = payload.username;
          if (payload.avatar) userUpdatePayload.avatar = payload.avatar;
          if (payload.description)
            userUpdatePayload.description = payload.description;
          if (payload.backdrop) userUpdatePayload.backdrop = payload.backdrop;

          dispatch(updateUser(userUpdatePayload));

          onClose();
          setOpen(false);
        } else {
          toast({
            title: "Error",
            description: `Failed to update Profile, Try again later, ${response.message}`,
            variant: "destructive",
          });
        }
      } else {
        toast({
          title: "No Changes",
          description: "No changes were made to the profile.",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: `An unexpected error occurred while updating Profile. ${error}`,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = async (
    e: ChangeEvent<HTMLInputElement>,
    type: "avatar" | "backdrop"
  ) => {
    const file = e.target.files?.[0];
    if (!file) {
      toast({
        description: "No file selected",
      });
      return;
    }

    type === "avatar" ? setAvatarLoading(true) : setBackdropLoading(true);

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

      if (type === "avatar") {
        setAvatar(uploadResponse.data);
      } else {
        setBackdrop(uploadResponse.data);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: `Failed to upload image: ${error}`,
        variant: "destructive",
      });
    } finally {
      type === "avatar" ? setAvatarLoading(false) : setBackdropLoading(false);
    }
  };

  const toggleCategory = (categoryName: string) => {
    if (categoryName === "Crypto") {
      setSelectedCategory(categoryName);
    }
  };

  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Edit Profile
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger></DialogTrigger>
        <DialogContent className="md:h-[80vh] h-[100dvh] md:max-w-[90%] lg:max-w-[60%] max-h-[100dvh] md:max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>Edit Profile</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 overflow-y-auto">
            <div className="relative flex justify-center items-center">
              {backdropLoading ? (
                <div className="rounded-lg w-full h-[18vh] flex items-center justify-center bg-[#D9D9D9] dark:bg-[#13141E]">
                  <LoaderCircle className="animate-spin" />
                </div>
              ) : (
                <Image
                  src={backdrop || "/dummy_image.jpg"}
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
          </div>

          <DialogFooter>
            <div className="flex item-center gap-2">
              <DialogClose asChild className="flex-1">
                <Button variant="ghost">Cancel</Button>
              </DialogClose>
              <Button
                onClick={handleSave}
                disabled={!isDirty || loading}
                className="flex-1"
              >
                {loading ? (
                  <>
                    <LoaderCircle className="animate-spin mr-2" /> Saving...
                  </>
                ) : (
                  "Save"
                )}
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default EditProfile;
