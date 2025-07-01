"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PiPencilSimple } from "react-icons/pi";
import EmptyState from "../EmptyState";
import CreateFAQ from "@/pageComponent/profile/components/FAQ/CreateFAQ";
import { PiQuestion } from "react-icons/pi";
interface FAQProps {
  faqs?: Array<{ faqId: string; question: string; answer: string }>;
  isEdit?: boolean;
  editAction?: (faqId: string, question: string, answer: string) => void;
}

export default function FaqTiles({
  faqs,
  isEdit = false,
  editAction,
}: FAQProps) {
  const [activeItem, setActiveItem] = useState<string | null>(
    faqs && faqs.length > 0 ? faqs[0].faqId : null
  );

  const handleValueChange = (value: string) => {
    setActiveItem(value === activeItem ? null : value);
  };

  return (
    <>
      {faqs && faqs.length > 0 ? (
        <>
          <Accordion
            type="single"
            collapsible
            defaultValue={faqs[0]?.faqId}
            className="w-full space-y-3 sm:space-y-6 md:space-y-7 lg:space-y-8"
            onValueChange={handleValueChange}
          >
            {faqs && faqs.length > 0 ? (
              <>
                {faqs.map((faq) => (
                  <AccordionItem
                    value={faq.faqId}
                    className={`rounded-2xl sm:rounded-3xl ${
                      activeItem === faq.faqId
                        ? "text-white"
                        : "bg-[#f4f3f4] dark:bg-transparent dark:border border-gray-400 dark:text-gray-300"
                    }`}
                    key={faq.faqId}
                    style={{
                      backgroundImage:
                        activeItem === faq.faqId
                          ? "linear-gradient(to bottom, #d07aff 0%, #9746FF 100%)"
                          : undefined,
                    }}
                  >
                    <AccordionTrigger className="w-full text-left text-[14.5px] sm:text-base md:text-[17px] lg:text-lg font-semibold px-4 md:px-6 pt-3 lg:pt-4 rounded-none sm:rounded-md transition-colors duration-200 ease-in-out flex justify-between items-center">
                      <div className="flex gap-3 items-center">
                        {isEdit && (
                          <div
                            onClick={(e: React.MouseEvent) => {
                              e.stopPropagation();
                              if (editAction) {
                                editAction(faq.faqId, faq.question, faq.answer);
                              }
                            }}
                            className="p-2 cursor-pointer rounded-full bg-[#13141E] border border-[#cccccc25] w-fit"
                          >
                            <PiPencilSimple color="white" />
                          </div>
                        )}
                        {faq.question}
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-4 pt-1 pb-3 sm:px-6 sm:pb-4 text-[13.5px] sm:text-base xl:text-[17px] xl:leading-6">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </>
            ) : (
              <></>
            )}
          </Accordion>
        </>
      ) : (
        <>
          <EmptyState
            icon={<PiQuestion size={32} />}
            header="No FAQ Found"
            paragraph="No frequently asked questions available."
            height="fit"
          />
        </>
      )}
    </>
  );
}
