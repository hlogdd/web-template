"use client";

import type { ColDef, GetRowIdParams, ICellRendererParams, RowClickedEvent, ValueFormatterParams } from "ag-grid-community";
import { Tag } from "antd";
import { useCallback, useMemo, useState } from "react";
import BaseFormAgGrid from "@/packages/core/BaseComponent/BaseFormAGGrid";
import { cn } from "@/packages/lib/utils";
import { mockTrades, type MockTradeRow } from "../mock/tradingMock";
import TradeDetailModal from "./TradeDetailModal";
import TradingPanelShell from "./TradingPanelShell";

const fmt = (n: number, d = 0) =>
  n.toLocaleString("vi-VN", { minimumFractionDigits: d, maximumFractionDigits: d });

function SideCell(p: ICellRendererParams<MockTradeRow>) {
  const side = String(p.value ?? "");
  return <Tag color={side === "Mua" ? "green" : "red"}>{side}</Tag>;
}

export default function TradesPanel() {
  const [detail, setDetail] = useState<MockTradeRow | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const onRowClicked = useCallback((e: RowClickedEvent<MockTradeRow>) => {
    if (e.data) {
      setDetail(e.data);
      setDetailOpen(true);
    }
  }, []);

  const columnDefs = useMemo<ColDef<MockTradeRow>[]>(
    () => [
      { field: "id", headerName: "Mã GD", pinned: "left", width: 120, flex: 0 },
      { field: "symbol", headerName: "HĐ", width: 104, flex: 0 },
      { field: "side", headerName: "Chiều", width: 100, flex: 0, cellRenderer: SideCell },
      {
        field: "qty",
        headerName: "KL",
        width: 64,
        flex: 0,
        valueFormatter: (p: ValueFormatterParams<MockTradeRow>) => fmt(Number(p.value), 0),
      },
      {
        field: "price",
        headerName: "Giá khớp",
        width: 96,
        flex: 0,
        valueFormatter: (p: ValueFormatterParams<MockTradeRow>) => fmt(Number(p.value), 2),
      },
      {
        field: "fee",
        headerName: "Phí (VNĐ)",
        width: 100,
        flex: 0,
        valueFormatter: (p: ValueFormatterParams<MockTradeRow>) => fmt(Number(p.value), 0),
      },
      { field: "executedAt", headerName: "Thời gian", minWidth: 140, flex: 1 },
    ],
    []
  );

  return (
    <TradingPanelShell
      title="Quản lý giao dịch"
      subtitle="Chọn một dòng để xem chi tiết khớp lệnh"
      actions={
        <span className="hidden rounded-full border border-border/70 bg-muted/40 px-2.5 py-1 text-[11px] font-medium text-muted-foreground sm:inline">
          Row click → chi tiết
        </span>
      }
    >
      <div
        className={cn(
          "h-full min-h-[220px] overflow-hidden rounded-lg border border-border/50 bg-background",
          "shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)] dark:shadow-[inset_0_1px_2px_rgba(0,0,0,0.25)]"
        )}
      >
        <BaseFormAgGrid
          rowData={mockTrades}
          columnDefs={columnDefs}
          autoFitColumns={false}
          className="min-h-[200px]"
          gridOptions={{
            getRowId: (params: GetRowIdParams<MockTradeRow>) => params.data?.key ?? "",
            rowHeight: 32,
            headerHeight: 34,
            pagination: true,
            paginationPageSize: 8,
            onRowClicked,
            rowStyle: { cursor: "pointer" },
          }}
        />
      </div>
      <TradeDetailModal trade={detail} open={detailOpen} onClose={() => setDetailOpen(false)} />
    </TradingPanelShell>
  );
}
