import React from "react";
import { Pagination } from "antd";
import { t } from "i18next";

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
  currentPage,
  pageSize,
  hideSizeChange = false,
  hidePagination = false,
  handleShowSetting = () => null,
}) => {
  if (hidePagination) return null;

  return (
    <div className="pagination flex items-center justify-between border border-t-0 border-border bg-background p-2">
      <div className="flex items-center gap-4">
        {handleShowSetting?.()}
      </div>
      <Pagination
        current={currentPage}
        pageSize={pageSize}
        total={totalCount}
        pageSizeOptions={sizeOption.map(String)}
        showSizeChanger={!hideSizeChange}
        onChange={(page, size) => {
          if (size !== pageSize) {
            onSizeChange(size);
          }
          if (page !== currentPage) {
            onPageChange(page);
          }
        }}
        showTotal={(total, range) =>
          `${range[0]}-${range[1]} / ${realTotalCount ?? total} ${t("BanGhi", "bản ghi")}`
        }
        size="small"
      />
    </div>
  );
};

export default BaseFormPagination;

