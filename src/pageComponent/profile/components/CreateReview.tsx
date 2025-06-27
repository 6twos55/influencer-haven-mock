import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { LoaderCircle, Star } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { isValidInput, validateInputs } from "../../../../utils/validation";
import Textarea from "@/modules/Textarea";
import { ValidationErrors } from "../../../../utils/type";
import apiRequest from "../../../../utils/apiRequest";
import StarRating from "@/modules/RenderRating";
import AvatarComp from "@/modules/AvatarComp";

const CreateReview = ({
  onClose,
  influencer_avatar,
  influencer_lastname,
  influencer_firstName,
  influencer_id,
  influencer_isActive,
  influencer_averageRating,
}: {
  onClose?: () => void;
  influencer_avatar: string;
  influencer_lastname: string;
  influencer_firstName: string;
  influencer_id: string;
  influencer_isActive: boolean;
  influencer_averageRating: number;
}) => {
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ValidationErrors>({});
  const [open, setOpen] = useState(false);

  const { toast } = useToast();

  const handleCreateReview = async () => {
    try {
      const errors = validateInputs({ rating: rating.toString() });
      const requiredFields = ["rating"];

      if (!isValidInput(errors, requiredFields)) {
        setError(errors);
        return;
      }
      setError({});
      const payload: {
        rating: number;
        message?: string;
      } = { rating };

      if (message && message.trim() !== "") {
        payload.message = message.trim();
      }

      setLoading(true);

      const response = await apiRequest(
        "POST",
        `/rate/${influencer_id}`,
        payload
      );

      if (response.success) {
        toast({
          title: "Success",
          description: "Review created successfully!",
        });
        setRating(0);
        setMessage("");
        setOpen(false);
        onClose?.();
      } else {
        toast({
          title: "Error",
          description:
            response.message || "Review creation failed. Please try again.",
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
        <Button variant={"outline"}>Add Review</Button>
      </DialogTrigger>
      <DialogContent className="md:h-[60vh] h-[100dvh] md:max-w-[80%] lg:max-w-[60%] max-h-[100dvh] md:max-h-[80vh]">
        <DialogHeader>
          <DialogTitle>Add a Review</DialogTitle>
          <DialogDescription>
            Share your experience with {influencer_firstName}{" "}
            {influencer_lastname}.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 overflow-y-auto">
          <div className="flex items-center gap-2">
            <AvatarComp
              avatar={influencer_avatar}
              isActive={influencer_isActive}
            />

            <div className="flex flex-col">
              <div className="text-[14px] font-medium">
                {influencer_firstName} {influencer_lastname}
              </div>
              <div className="flex items-center gap-2">
                <Star size={16} fill="#ffa72c" stroke="none" />
                <span className="text-[14px] font-medium">
                  {influencer_averageRating}
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-2">
            <div className="text-[14px] font-medium">Add Rating</div>
            <StarRating rating={rating} onRatingChange={setRating} />
            {error.rating && (
              <span className="text-sm text-red-500">{error.rating}</span>
            )}
          </div>
          <div className="flex flex-1 flex-col gap-2">
            <div className="text-[14px] font-medium">Add Review</div>
            <Textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share your experience..."
            />
          </div>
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
              onClick={handleCreateReview}
              className="flex-1"
              disabled={loading || rating === 0}
            >
              {loading ? <LoaderCircle className="animate-spin" /> : "Submit"}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CreateReview;
