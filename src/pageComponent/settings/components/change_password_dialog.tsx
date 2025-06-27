import React, { useState } from "react";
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
import { LoaderCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import apiRequest from "../../../../utils/apiRequest";
import { ValidationErrors } from "../../../../utils/type";
import { isValidInput, validateInputs } from "../../../../utils/validation";

const ChangePasswordDialog = ({ onClose }: { onClose?: () => void }) => {
  const [newPassword, setNewPassword] = useState("");
  const [oldPassword, setOldPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ValidationErrors>({});
  const [open, setOpen] = useState(false);

  const { toast } = useToast();

  const handleChangePassword = async () => {
    try {
      const errors = validateInputs({ newPassword, oldPassword });
      const requiredFields = ["newPassword", "oldPassword"];

      if (!isValidInput(errors, requiredFields)) {
        setError(errors);
        setLoading(false);
        return;
      }
      setError({});
      const payload = {
        newPassword: newPassword.trim(),
        oldPassword: oldPassword.trim(),
      };
      setLoading(true);

      const response = await apiRequest("PUT", "/password/update", payload);

      if (response.success) {
        toast({ title: "Success", description: response.message });
        setNewPassword("");
        setOldPassword("");
        setOpen(false);
        onClose?.();
      } else {
        toast({
          title: "Error",
          description: response.message,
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

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Change Password</Button>
      </DialogTrigger>
      <DialogContent className="md:h-[60vh] h-[100dvh] md:max-w-[50%] lg:max-w-[40%] max-h-[100dvh] md:max-h-[80vh]">
        <DialogHeader>
          <DialogTitle>Create New Password</DialogTitle>
          <DialogDescription>
            {" "}
            Please enter your new password below.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 overflow-y-auto">
          <Input
            placeholder="Old Password"
            type="password"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
            error={error.oldPassword}
          />
          <Input
            placeholder="New Password"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            error={error.newPassword}
          />
        </div>
        <DialogFooter>
          <div className="flex item-center gap-2">
            <Button
              variant="ghost"
              disabled={loading}
              onClick={() => setOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={!loading ? handleChangePassword : undefined}
              className="flex-1"
              disabled={loading}
            >
              {loading ? (
                <LoaderCircle className="animate-spin" />
              ) : (
                "Change Password"
              )}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ChangePasswordDialog;
