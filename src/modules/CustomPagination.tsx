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

export function CustomPagination({ paginationData }: CustomPaginationProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const { currentPage, totalPages } = paginationData;

  const createPageURL = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", pageNumber.toString());
    return `?${params.toString()}`;
  };

  const handlePageChange = (pageNumber: number) => {
    router.push(createPageURL(pageNumber));
  };

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            className="cursor-pointer"
            onClick={() => currentPage > 1 && handlePageChange(currentPage - 1)}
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
                  onClick={() => handlePageChange(pageNumber)}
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
              currentPage < totalPages && handlePageChange(currentPage + 1)
            }
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
