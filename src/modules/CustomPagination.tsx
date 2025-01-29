"use client";

import { useRouter, useSearchParams } from "next/navigation";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { PaginationData } from "../../utils/type";

interface CustomPaginationProps {
  paginationData: PaginationData;
}

interface CustomPaginationProps {
  paginationData: PaginationData;
  onPageChange: (pageNumber: number) => void;
}

export function CustomPagination({
  paginationData,
  onPageChange,
}: CustomPaginationProps) {
  const { currentPage, totalPages } = paginationData;

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            className="cursor-pointer"
            onClick={() => currentPage > 1 && onPageChange(currentPage - 1)}
          />
        </PaginationItem>

        {[...Array(totalPages)].map((_, index) => {
          const pageNumber = index + 1;
          const isCurrentPage = pageNumber === currentPage;
          const isFirstPage = pageNumber === 1;
          const isLastPage = pageNumber === totalPages;
          const isWithinTwoPages = Math.abs(pageNumber - currentPage) <= 2;

          if (isFirstPage || isLastPage || isWithinTwoPages) {
            return (
              <PaginationItem key={pageNumber}>
                <PaginationLink
                  className="cursor-pointer"
                  onClick={() => onPageChange(pageNumber)}
                  isActive={isCurrentPage}
                >
                  {pageNumber}
                </PaginationLink>
              </PaginationItem>
            );
          } else if (pageNumber === 2 || pageNumber === totalPages - 1) {
            return <PaginationEllipsis key={pageNumber} />;
          }
          return null;
        })}

        <PaginationItem>
          <PaginationNext
            className="cursor-pointer"
            onClick={() =>
              currentPage < totalPages && onPageChange(currentPage + 1)
            }
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}