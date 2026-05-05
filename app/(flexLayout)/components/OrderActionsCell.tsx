"use client";

import { Button, Space } from "antd";
import type { ICellRendererParams } from "ag-grid-community";
import type { MockOrderRow } from "../mock/tradingMock";

export type OrderGridContext = {
  onEdit: (row: MockOrderRow) => void;
  onCancel: (row: MockOrderRow) => void;
};

export function OrderActionsCell(params: ICellRendererParams<MockOrderRow, OrderGridContext>) {
  const row = params.data;
  const ctx = params.context;
  if (!row || !ctx) return null;
  if (row.status === "Đã hủy") {
    return <span className="text-xs text-muted-foreground">—</span>;
  }
  return (
    <Space size={6} className="flex h-full items-center py-0.5">
      <Button size="small" type="default" className="text-xs font-medium shadow-sm" onClick={() => ctx.onEdit(row)}>
        Sửa
      </Button>
      <Button size="small" danger type="primary" ghost className="text-xs font-medium" onClick={() => ctx.onCancel(row)}>
        Hủy
      </Button>
    </Space>
  );
}
