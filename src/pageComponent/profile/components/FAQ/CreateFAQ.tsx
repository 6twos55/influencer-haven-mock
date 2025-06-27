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
import { ValidationErrors } from "../../../../../utils/type";
import { LoaderCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { isValidInput, validateInputs } from "../../../../../utils/validation";
import apiRequest from "../../../../../utils/apiRequest";
import Textarea from "@/modules/Textarea";

const CreateFAQ = ({ onClose }: { onClose?: () => void }) => {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ValidationErrors>({});
  const [open, setOpen] = useState(false);

  const { toast } = useToast();

  const handleCreateFAQ = async () => {
    try {
      const errors = validateInputs({ question, answer });
      const requiredFields = ["question", "answer"];

      if (!isValidInput(errors, requiredFields)) {
        setError(errors);
        return;
      }
      setError({});
      const payload = { question: question.trim(), answer: answer.trim() };
      setLoading(true);

      const response = await apiRequest("POST", "/faq", payload);

      if (response.success) {
        toast({ title: "Success", description: "FAQ created successfully!" });
        setQuestion("");
        setAnswer("");
        setOpen(false);
        onClose?.();
      } else {
        toast({
          title: "Error",
          description:
            response.message || "FAQ creation failed. Please try again.",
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
        <Button variant={"outline"}>Create FAQ</Button>
      </DialogTrigger>
      <DialogContent className="md:h-[60vh] h-[100dvh] md:max-w-[80%] lg:max-w-[60%] max-h-[100dvh] md:max-h-[80vh]">
        <DialogHeader>
          <DialogTitle>Add frequently asked question</DialogTitle>
          <DialogDescription></DialogDescription>
        </DialogHeader>
        <div className="space-y-4 overflow-y-auto">
          <div className="flex flex-1 flex-col gap-2">
            <div className="text-[14px] font-medium">Question</div>
            <Input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              error={error.question}
              placeholder="e.g., How long will it take you to deliver?"
            />
          </div>
          <div className="flex flex-1 flex-col gap-2">
            <div className="text-[14px] font-medium">Answer</div>
            <Textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Provide your answer here..."
              error={error.answer}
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
              onClick={handleCreateFAQ}
              className="flex-1"
              disabled={loading}
            >
              {loading ? <LoaderCircle className="animate-spin" /> : "Create"}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CreateFAQ;
