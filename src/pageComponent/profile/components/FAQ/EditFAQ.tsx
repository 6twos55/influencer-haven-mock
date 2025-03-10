import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import Input from "@/modules/Input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import apiRequest from "../../../../../utils/apiRequest";
import { LoaderCircle } from "lucide-react";
import ConfirmPopUp from "@/modules/ConfirmPopUp";
import Textarea from "@/modules/Textarea";
import { ValidationErrors } from "../../../../../utils/type";
import { isValidInput, validateInputs } from "../../../../../utils/validation";
import { PiTrash } from "react-icons/pi";

interface EditFAQProps {
  faqId: string;
  initialQuestion: string;
  initialAnswer: string;
  onClose: () => void;
}

const EditFAQ = ({
  faqId,
  initialQuestion,
  initialAnswer,
  onClose,
}: EditFAQProps) => {
  const [question, setQuestion] = useState(initialQuestion);
  const [answer, setAnswer] = useState(initialAnswer);
  const [isDirty, setIsDirty] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ValidationErrors>({});
  const [deleteLoading, setDeleteLoading] = useState(false);

  const { toast } = useToast();

  useEffect(() => {
    if (question !== initialQuestion || answer !== initialAnswer) {
      setIsDirty(true);
    } else {
      setIsDirty(false);
    }
  }, [question, answer, initialQuestion, initialAnswer]);

  const handleSave = async () => {
    try {
      const errors = validateInputs({ question, answer });
      const requiredFields = ["question", "answer"];

      if (!isValidInput(errors, requiredFields)) {
        setError(errors);
        return;
      }
      setError({});
      const payload = {
        question: question.trim(),
        answer: answer.trim(),
      };
      const response = await apiRequest("PATCH", `/faq/${faqId}`, payload);

      setLoading(true);
      if (response.success) {
        toast({ title: "Success", description: "FAQ updated successfully!" });
        onClose?.();
      } else {
        toast({
          title: "Error",
          description: "Failed to update FAQ.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred while updating FAQ.",
        variant: "destructive",
      });
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      setDeleteLoading(true);
      const response = await apiRequest("DELETE", `/faq/${faqId}`);

      if (response.success) {
        toast({
          title: "Success",
          description: "FAQ deleted successfully!",
        });
        onClose();
      } else {
        toast({
          title: "Error",
          description: "Failed to delete FAQ.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred while deleting FAQ.",
        variant: "destructive",
      });
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <>
      <Dialog open={true} onOpenChange={onClose}>
        <DialogContent className="md:h-[60vh] h-[100dvh] md:max-w-[90%] lg:max-w-[70%] max-h-[100dvh] md:max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>Edit your frequently asked question</DialogTitle>
            <DialogDescription>
              Frequently asked questions are listed on your profile and make it
              easy for brands to see some questions they might want answered.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 overflow-y-auto">
            <div className="flex flex-1 flex-col gap-2">
              <div className="text-[14px] font-medium">Question</div>
              <Input
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="e.g. How long will it take you to deliver?"
                error={error.question}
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
                title="Delete FAQ?"
                description="This action cannot be undone. Are you sure you want to delete this FAQ?"
                handleConfirm={handleDelete}
                loading={loading}
              />
              <DialogClose className="flex-1" asChild>
                <Button variant="ghost" disabled={loading}>
                  Cancel
                </Button>
              </DialogClose>
              <Button
                className="flex-1"
                onClick={handleSave}
                disabled={!isDirty || loading}
              >
                {loading ? <LoaderCircle className="animate-spin" /> : "Save"}
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default EditFAQ;
