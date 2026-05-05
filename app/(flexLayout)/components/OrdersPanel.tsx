"use client";

import type { ColDef, GetRowIdParams, ICellRendererParams, ValueFormatterParams } from "ag-grid-community";
import { message, Tag } from "antd";
import { useCallback, useMemo, useState } from "react";
import BaseFormAgGrid from "@/packages/core/BaseComponent/BaseFormAGGrid";
import { cn } from "@/packages/lib/utils";
import { mockOrders, type MockOrderRow } from "../mock/tradingMock";
import OrderCancelModal from "./OrderCancelModal";
import OrderEditModal from "./OrderEditModal";
import { OrderActionsCell, type OrderGridContext } from "./OrderActionsCell";
import TradingPanelShell from "./TradingPanelShell";

const fmt = (n: number, d = 0) =>
  n.toLocaleString("vi-VN", { minimumFractionDigits: d, maximumFractionDigits: d });

const statusColor: Record<string, string> = {
  "Chờ khớp": "processing",
  "Đã khớp một phần": "warning",
  "Đã hủy": "default",
  "Đã khớp": "success",
};

function StatusCell(p: ICellRendererParams<MockOrderRow, OrderGridContext>) {
  const s = String(p.value ?? "");
  return <Tag color={statusColor[s] ?? "default"}>{s}</Tag>;
}

function SideCell(p: ICellRendererParams<MockOrderRow, OrderGridContext>) {
  const side = String(p.value ?? "");
  return <Tag color={side === "Mua" ? "green" : "red"}>{side}</Tag>;
}

export default function OrdersPanel() {
  const [rows, setRows] = useState<MockOrderRow[]>(() => [...mockOrders]);
  const [editing, setEditing] = useState<MockOrderRow | null>(null);
  const [cancelling, setCancelling] = useState<MockOrderRow | null>(null);

  const onEdit = useCallback((row: MockOrderRow) => setEditing(row), []);
  const onCancel = useCallback((row: MockOrderRow) => setCancelling(row), []);

  const gridContext = useMemo<OrderGridContext>(
    () => ({
      onEdit,
      onCancel,
    }),
    [onEdit, onCancel]
  );

  const columnDefs = useMemo<ColDef<MockOrderRow>[]>(
    () => [
      { field: "id", headerName: "Mã lệnh", pinned: "left", width: 148, flex: 0 },
      { field: "symbol", headerName: "HĐ", width: 104, flex: 0 },
      { field: "side", headerName: "Chiều", width: 100, flex: 0, cellRenderer: SideCell },
      { field: "type", headerName: "Loại", width: 64, flex: 0 },
      {
        field: "qty",
        headerName: "KL",
        width: 64,
        flex: 0,
        valueFormatter: (p: ValueFormatterParams<MockOrderRow>) => fmt(Number(p.value), 0),
      },
      {
        field: "price",
        headerName: "Giá",
        width: 88,
        flex: 0,
        valueFormatter: (p: ValueFormatterParams<MockOrderRow>) =>
          p.value == null ? "—" : fmt(Number(p.value), 2),
      },
      { field: "status", headerName: "Trạng thái", minWidth: 148, flex: 1, cellRenderer: StatusCell },
      { field: "placedAt", headerName: "Đặt lúc", width: 148, flex: 0 },
      {
        headerName: "Thao tác",
        width: 148,
        flex: 0,
        sortable: false,
        filter: false,
        cellRenderer: OrderActionsCell,
      },
    ],
    []
  );

  const handleSave = (key: string, patch: Pick<MockOrderRow, "type" | "qty" | "price">) => {
    setRows((prev) => prev.map((o) => (o.key === key ? { ...o, ...patch } : o)));
    message.success("Đã cập nhật lệnh (demo).");
  };

  const handleCancelConfirm = (key: string, reason: string) => {
    setRows((prev) => prev.map((o) => (o.key === key ? { ...o, status: "Đã hủy" } : o)));
    message.success("Đã hủy lệnh (demo).");
    if (reason) message.info(`Lý do: ${reason}`);
  };

  return (
    <TradingPanelShell title="Quản lý lệnh" subtitle="Sửa / hủy lệnh chờ — dữ liệu demo">
      <div
        className={cn(
          "h-full min-h-55 overflow-hidden rounded-lg border border-border/50 bg-background",
          "shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)] dark:shadow-[inset_0_1px_2px_rgba(0,0,0,0.25)]"
        )}
      >
        <BaseFormAgGrid
          rowData={rows}
          columnDefs={columnDefs}
          autoFitColumns={false}
          className="min-h-50"
          gridOptions={{
            context: gridContext,
            getRowId: (params: GetRowIdParams<MockOrderRow, OrderGridContext>) => params.data?.key ?? "",
            rowHeight: 32,
            headerHeight: 34,
            pagination: true,
            paginationPageSize: 8,
          }}
        />
      </div>
      <OrderEditModal
        open={!!editing}
        order={editing}
        onClose={() => setEditing(null)}
        onSave={handleSave}
      />
      <OrderCancelModal
        open={!!cancelling}
        order={cancelling}
        onClose={() => setCancelling(null)}
        onConfirm={handleCancelConfirm}
      />
    </TradingPanelShell>
  );
}
