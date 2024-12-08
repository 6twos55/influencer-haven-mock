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

const CreateFAQ = ({ fetchFAQData }: { fetchFAQData: () => void }) => {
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
      console.log(response);

      if (response.success) {
        toast({ title: "Success", description: "FAQ created successfully!" });
        fetchFAQData();
        setOpen(false);
      } else {
        toast({
          title: "Error",
          description:
            response.message || "FAQ creation failed. Please try again.",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <Button variant="ghost">Create FAQ</Button>
      </DialogTrigger>
      <DialogContent className="md:h-[60vh] h-[100dvh] md:max-w-[90%] lg:max-w-[70%] max-h-[100dvh] md:max-h-[80vh]">
        <DialogHeader>
          <DialogTitle>Add your frequently asked question</DialogTitle>
          <DialogDescription>
            Frequently asked questions are listed on your profile and make it
            easy for brands to find answers to common queries.
          </DialogDescription>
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
            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Provide your answer here..."
              className="rounded-lg bg-transparent outline-none w-full p-2 md:p-4 text-[16px] border border-[#BCBCBC] dark:border-[#888]"
            />
          </div>
        </div>
        <DialogFooter className="md:flex md:items-end md:justify-end">
          <DialogClose asChild>
            <Button variant="ghost" disabled={loading}>
              Cancel
            </Button>
          </DialogClose>
          <DialogClose asChild>
            <Button onClick={handleCreateFAQ} disabled={loading}>
              {loading ? <LoaderCircle className="animate-spin" /> : "Save"}
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CreateFAQ;
