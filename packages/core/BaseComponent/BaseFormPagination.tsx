import React, { useMemo } from "react";
import { t } from "i18next";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";

const DOTS = "...";

const range = (start: number, end: number): number[] => {
  const length = end - start + 1;
  return Array.from({ length }, (_, idx) => idx + start);
};

const usePagination = ({ totalCount, pageSize, siblingCount = 1, currentPage }: { totalCount: number; pageSize: number; siblingCount?: number; currentPage: number }): (number | string)[] => {
  const paginationRange = useMemo(() => {
    const totalPageCount = Math.ceil(totalCount / pageSize);
    const totalPageNumbers = siblingCount + 5;

    if (totalPageNumbers >= totalPageCount) {
      return range(1, totalPageCount);
    }

    const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
    const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPageCount);

    const shouldShowLeftDots = leftSiblingIndex > 2;
    const shouldShowRightDots = rightSiblingIndex < totalPageCount - 2;

    const firstPageIndex = 1;
    const lastPageIndex = totalPageCount;

    if (!shouldShowLeftDots && shouldShowRightDots) {
      const leftItemCount = 3 + 2 * siblingCount;
      const leftRange = range(1, leftItemCount);
      return [...leftRange, DOTS, totalPageCount];
    }

    if (shouldShowLeftDots && !shouldShowRightDots) {
      const rightItemCount = 3 + 2 * siblingCount;
      const rightRange = range(totalPageCount - rightItemCount + 1, totalPageCount);
      return [firstPageIndex, DOTS, ...rightRange];
    }

    if (shouldShowLeftDots && shouldShowRightDots) {
      const middleRange = range(leftSiblingIndex, rightSiblingIndex);
      return [firstPageIndex, DOTS, ...middleRange, DOTS, lastPageIndex];
    }

    return [];
  }, [totalCount, pageSize, siblingCount, currentPage]);

  return paginationRange;
};

interface BaseFormPaginationProps {
  selectedCount?: number;
  sizeOption?: number[];
  onPageChange: (page: number) => void;
  onSizeChange: (size: number) => void;
  realTotalCount?: number;
  totalCount: number;
  siblingCount?: number;
  currentPage: number;
  pageSize: number;
  hideSizeChange?: boolean;
  hidePagination?: boolean;
  handleShowSetting?: () => React.ReactNode;
  handleExport?: () => void;
  hideExport?: boolean;
  disabledExport?: boolean;
}

const BaseFormPagination: React.FC<BaseFormPaginationProps> = ({
  sizeOption = [10, 20, 30, 50],
  onPageChange,
  onSizeChange,
  realTotalCount,
  totalCount,
  siblingCount = 1,
  currentPage,
  pageSize,
  hideSizeChange = false,
  hidePagination = false,
  handleShowSetting = () => null,
}) => {
  const paginationRange = usePagination({
    currentPage,
    totalCount,
    siblingCount,
    pageSize,
  });

  const onNext = () => onPageChange(currentPage + 1);
  const onPrevious = () => onPageChange(currentPage - 1);
  const lastPage = paginationRange[paginationRange.length - 1] as number;

  return (
    <div className="pagination flex items-center justify-between border border-t-0 border-[var(--border)] bg-background p-1">
      {/* Left section */}
      <div className="flex items-center gap-4">
        {!hideSizeChange && (
          <div className="flex items-center gap-2 text-[13px]">
            <Select value={String(pageSize)} onValueChange={(val) => onSizeChange(Number(val))} >
              <SelectTrigger className="w-[64px] text-xs px-2 py-1 rounded-none" size="sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {sizeOption.map((e) => (
                  <SelectItem key={e} value={String(e)} className="text-xs py-1">
                    {e}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <span className="text-muted-foreground whitespace-nowrap">
              / {realTotalCount ?? totalCount} {t("BanGhi")}
            </span>

            {handleShowSetting?.()}
          </div>
        )}
      </div>

      {/* Pagination */}
      {!hidePagination && (
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => onPageChange(1)}>
            <ChevronsLeft className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-7 w-7" disabled={currentPage === 1} onClick={onPrevious}>
            <ChevronLeft className="w-4 h-4" />
          </Button>

          {paginationRange.map((pageNumber, idx) =>
            pageNumber === DOTS ? (
              <span key={idx} className="px-1 text-xs text-muted-foreground">
                ...
              </span>
            ) : (
              <Button key={idx} variant={pageNumber === currentPage ? "default" : "ghost"} size="icon" className="h-7 w-7 text-xs" onClick={() => onPageChange(pageNumber as number)}>
                {pageNumber}
              </Button>
            )
          )}

          <Button variant="ghost" size="icon" className="h-7 w-7" disabled={currentPage === lastPage} onClick={onNext}>
            <ChevronRight className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => onPageChange(lastPage)}>
            <ChevronsRight className="w-4 h-4" />
          </Button>
        </div>
      )}
    </div>
  );
};

export default BaseFormPagination;
