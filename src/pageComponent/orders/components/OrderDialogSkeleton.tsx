import {
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";

const OrderDialogSkeleton = () => {
  return (
    <DialogContent className="max-w-full sm:max-w-xl md:max-w-2xl lg:max-w-2xl py-3 sm:py-6 px-4 xs:px-7 sm:px-9 md:px-12 sm:!rounded-3xl">
      <DialogTitle />
      <DialogDescription />
      <div className="flex flex-col gap-4">
        {/* Progress Bar Skeleton */}
        <div className="flex items-center justify-between mt-4 mx-2 sm:mx-3 md:mx-5">
          <Skeleton className="w-3 h-3 rounded-full" />
          <Skeleton className="flex-1 h-[1.6px] mx-1.5" />
          <Skeleton className="w-3 h-3 rounded-full" />
          <Skeleton className="flex-1 h-[1.6px] mx-1.5" />
          <Skeleton className="w-3 h-3 rounded-full" />
        </div>

        {/* Created On Skeleton */}
        <Skeleton className="h-4 w-48 self-center my-3" />

        {/* Payment Details Skeleton */}
        <Skeleton className="h-10 w-full rounded-lg" />

        {/* Package Details Skeleton */}
        <p className="text-xs font-bold md:text-sm text-primary mt-5 mb-2 opacity-[0.7]">
          PACKAGE DETAILS
        </p>
        <section className="flex flex-col gap-5 sm:flex-row">
          <Skeleton className="sm:h-48 h-48 w-full sm:w-48 rounded-xl" />
          <div className="flex flex-col gap-3 w-full">
            <div className="grid grid-cols-2 gap-5">
              <span className="flex flex-col gap-1">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-5 w-24" />
              </span>
              <span className="flex flex-col gap-1">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-5 w-24" />
              </span>
              <span className="flex flex-col gap-1">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-5 w-24" />
              </span>
              <span className="flex flex-col gap-1">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-5 w-24" />
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-12 w-full" />
            </div>
          </div>
        </section>

        {/* Profile Skeleton */}
        <p className="text-xs font-bold md:text-sm text-primary mt-5 mb-2 opacity-[0.7]">
          PROFILE
        </p>
        <section className="flex gap-1 py-2 px-4 rounded-lg border justify-between border-[#888] sm:gap-1.5 items-center w-full">
          <div className="flex items-start gap-3">
            <Skeleton className="h-12 w-12 rounded-full" />
            <div className="flex items-start flex-col gap-1">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-3 w-20" />
            </div>
          </div>
          <Skeleton className="h-8 w-8" />
        </section>
      </div>
    </DialogContent>
  );
};

export default OrderDialogSkeleton;
