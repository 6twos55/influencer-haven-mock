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

interface EditFAQProps {
  faqId: string;
  initialQuestion: string;
  initialAnswer: string;
  onClose: () => void;
}

const EditFAQ: React.FC<EditFAQProps> = ({
  faqId,
  initialQuestion,
  initialAnswer,
  onClose,
}) => {
  const [question, setQuestion] = useState(initialQuestion);
  const [answer, setAnswer] = useState(initialAnswer);
  const [isDirty, setIsDirty] = useState(false);
  const [loading, setLoading] = useState(false);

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
      const payload = {
        faqId,
        question: question.trim(),
        answer: answer.trim(),
      };
      const response = await apiRequest("PATCH", `/faq/${faqId}`, payload);

      setLoading(true);
      if (response.success) {
        toast({ title: "Success", description: "FAQ updated successfully!" });
        onClose();
      } else {
        toast({
          title: "Error",
          description: "Failed to update FAQ.",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred while updating FAQ.",
      });
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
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
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred while deleting FAQ.",
      });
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
              />
            </div>
            <div className="flex flex-1 flex-col gap-2">
              <div className="text-[14px] font-medium">Answer</div>
              <textarea
                className="rounded-lg bg-transparent outline-none w-full p-2 md:p-4 text-[16px] border border-[#BCBCBC] dark:border-[#888]"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter className="md:flex md:items-end md:justify-end gap-2">
            <ConfirmPopUp
              triggerText="Delete FAQ"
              confirmText="Delete"
              cancelText="Cancel"
              title="Delete FAQ?"
              description="This action cannot be undone. Are you sure you want to delete this FAQ?"
              handleConfirm={handleDelete}
              loading={loading}
            />
            <DialogClose asChild>
              <Button variant="ghost" disabled={loading}>
                Cancel
              </Button>
            </DialogClose>
            <Button onClick={handleSave} disabled={!isDirty || loading}>
              {loading ? <LoaderCircle className="animate-spin" /> : "Save"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default EditFAQ;
