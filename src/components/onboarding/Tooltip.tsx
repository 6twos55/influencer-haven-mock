"use client";
import React, {
  useEffect,
  useRef,
  useState,
  useCallback,
  useLayoutEffect,
} from "react";
import { useOnboarding } from "./OnboardingContext";
import { useTheme } from "next-themes";
import useMediaQuery from "@/hooks/use-media-query";

interface TooltipProps {
  title: string;
  description: string;
  selector: string;
  step: number;
  totalSteps: number;
  align?: "left" | "right";
  position?: "top" | "bottom";
  placement?: "left" | "right";
}

const Tooltip = ({
  title,
  description,
  selector,
  step,
  totalSteps,
  align = "left",
  position = "bottom",
  placement,
}: TooltipProps) => {
  const { nextStep, prevStep, closeOnboarding } = useOnboarding();
  const { theme } = useTheme();
  const [pos, setPos] = useState({ top: -999, left: -999 });
  const [targetRect, setTargetRect] = useState<DOMRect | null>(null);
  const targetRef = useRef<HTMLElement | null>(null);
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const isSmallScreen = useMediaQuery("(max-width: 640px)");

  const updatePosition = useCallback(() => {
    if (targetRef.current) {
      const rect = targetRef.current.getBoundingClientRect();
      setTargetRect(rect);
    }
  }, []);

  useEffect(() => {
    const findElement = () => {
      const element = document.querySelector(selector) as HTMLElement;
      if (element) {
        targetRef.current = element;
        element.scrollIntoView({ behavior: "smooth", block: "center" });

        setTimeout(() => {
          updatePosition();
          element.style.zIndex = "10001";
          element.style.position = "relative";
          window.addEventListener("scroll", updatePosition, true);
          window.addEventListener("resize", updatePosition);
        }, 500);
      }
    };

    // Delay to allow menu to open
    const timer = setTimeout(findElement, 100);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", updatePosition, true);
      window.removeEventListener("resize", updatePosition);
      if (targetRef.current) {
        targetRef.current.style.zIndex = "";
        targetRef.current.style.position = "";
      }
    };
  }, [selector, updatePosition]);

  useLayoutEffect(() => {
    if (targetRect && tooltipRef.current) {
      const tooltipRect = tooltipRef.current.getBoundingClientRect();
      let top = 0;
      let left = 0;

      if (placement === "left" && !isSmallScreen) {
        top = targetRect.top + (targetRect.height - tooltipRect.height) / 2;
        left = targetRect.left - tooltipRect.width - 15;
      } else if (placement === "right" && !isSmallScreen) {
        top = targetRect.top + (targetRect.height - tooltipRect.height) / 2;
        left = targetRect.right + 10;
      } else {
        if (position === "bottom") {
          top = targetRect.bottom + 10;
        } else {
          top = targetRect.top - tooltipRect.height - 10;
        }

        // When on a small screen, force right alignment for bottom-placed tooltips
        if (isSmallScreen) {
          left = targetRect.right - tooltipRect.width;
        } else {
          if (align === "left") {
            left = targetRect.left;
          } else {
            left = targetRect.right - tooltipRect.width;
          }
        }
      }

      // Adjust if out of bounds
      if (left < 0) left = 10;
      if (left + tooltipRect.width > window.innerWidth) {
        left = window.innerWidth - tooltipRect.width - 10;
      }

      setPos({ top, left });
    }
  }, [targetRect, align, position, placement, isSmallScreen]);

  if (!targetRect) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[10000]">
      <div
        className="fixed inset-0 bg-black bg-opacity-65"
        onClick={closeOnboarding}
      ></div>
      <div
        ref={tooltipRef}
        className={`absolute rounded-lg p-5 shadow-lg w-auto max-w-[calc(100vw-40px)] transition-all duration-300 ${
          theme === "dark" ? "bg-gray-800 text-white" : "bg-white text-black"
        } sm:max-w-xs`}
        style={{
          top: `${pos.top}px`,
          left: `${pos.left}px`,
          visibility: pos.top === -999 ? "hidden" : "visible",
        }}
      >
        <div className="space-y-2">
          <h3 className="font-bold text-lg sm:text-xl">{title}</h3>
          <p className="text-sm sm:text-base mt-1">{description}</p>
        </div>
        <div className="flex justify-between items-center mt-6">
          <div>
            {step > 1 && (
              <button
                onClick={prevStep}
                className="text-xs sm:text-sm hover:underline font-semibold"
              >
                Back
              </button>
            )}
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-xs sm:text-sm font-bold">
              {step}/{totalSteps}
            </span>
            {step < totalSteps ? (
              <button
                onClick={nextStep}
                className="bg-purple-600 text-white px-4 py-2 sm:px-5 sm:py-2 rounded-md text-sm sm:text-base font-semibold"
              >
                Next
              </button>
            ) : (
              <button
                onClick={closeOnboarding}
                className="bg-green-500 text-white px-4 py-2 sm:px-5 sm:py-2 rounded-md text-sm sm:text-base font-semibold"
              >
                Finish
              </button>
            )}
          </div>
        </div>
      </div>
      <div
        className="absolute border-2 border-dashed border-blue-500 rounded-lg transition-all duration-300"
        style={{
          top: `${targetRect.top - 4}px`,
          left: `${targetRect.left - 4}px`,
          width: `${targetRect.width + 8}px`,
          height: `${targetRect.height + 8}px`,
          pointerEvents: "none",
        }}
      ></div>
    </div>
  );
};

export default Tooltip;
