"use client";

import type { CellClassParams, ColDef, GetRowIdParams, ValueFormatterParams } from "ag-grid-community";
import { useMemo } from "react";
import BaseFormAgGrid from "@/packages/core/BaseComponent/BaseFormAGGrid";
import { cn } from "@/packages/lib/utils";
import { mockPriceBoard, type MockPriceRow } from "../mock/tradingMock";
import TradingPanelShell from "./TradingPanelShell";

const fmt = (n: number, d = 0) =>
  n.toLocaleString("vi-VN", { minimumFractionDigits: d, maximumFractionDigits: d });

const numFmt =
  (decimals: number) =>
  (p: ValueFormatterParams<MockPriceRow>): string =>
    p.value == null ? "" : fmt(Number(p.value), decimals);

export default function PriceBoardPanel() {
  const columnDefs = useMemo<ColDef<MockPriceRow>[]>(
    () => [
      { field: "symbol", headerName: "Mã HĐ", pinned: "left", width: 108, flex: 0 },
      { field: "name", headerName: "Tên HĐ", minWidth: 168, flex: 1 },
      { field: "ref", headerName: "TH", width: 76, flex: 0, valueFormatter: numFmt(2) },
      { field: "ceil", headerName: "Trần", width: 76, flex: 0, valueFormatter: numFmt(2) },
      { field: "floor", headerName: "Sàn", width: 76, flex: 0, valueFormatter: numFmt(2) },
      {
        field: "last",
        headerName: "Khớp",
        width: 84,
        flex: 0,
        valueFormatter: numFmt(2),
        cellClassRules: {
          "price-green": (p: CellClassParams<MockPriceRow>) => (p.data?.changePct ?? 0) > 0,
          "price-red": (p: CellClassParams<MockPriceRow>) => (p.data?.changePct ?? 0) < 0,
        },
      },
      {
        field: "changePct",
        headerName: "+/- %",
        width: 82,
        flex: 0,
        valueFormatter: (p: ValueFormatterParams<MockPriceRow>): string => {
          const v = Number(p.value);
          if (Number.isNaN(v)) return "";
          return `${v > 0 ? "+" : ""}${fmt(v, 2)}%`;
        },
        cellClassRules: {
          "price-green": (p: CellClassParams<MockPriceRow>) => Number(p.value) > 0,
          "price-red": (p: CellClassParams<MockPriceRow>) => Number(p.value) < 0,
        },
      },
      { field: "bid1", headerName: "Mua 1", width: 80, flex: 0, valueFormatter: numFmt(2) },
      { field: "bid1Vol", headerName: "KL mua", width: 84, flex: 0, valueFormatter: numFmt(0) },
      { field: "ask1", headerName: "Bán 1", width: 80, flex: 0, valueFormatter: numFmt(2) },
      { field: "ask1Vol", headerName: "KL bán", width: 84, flex: 0, valueFormatter: numFmt(0) },
      { field: "totalVol", headerName: "Tổng KL", width: 92, flex: 0, valueFormatter: numFmt(0) },
    ],
    []
  );

  return (
    <TradingPanelShell
      title="Bảng giá hợp đồng"
      subtitle="Theo dõi giá khớp · chiều mua/bán — dữ liệu demo"
      actions={
        <span
          className={cn(
            "inline-flex items-center gap-2 rounded-full border border-emerald-500/25",
            "bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400"
          )}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          Live
        </span>
      }
    >
      <div className="flex h-full min-h-50 flex-col gap-3">
        <div
          className={cn(
            "min-h-0 flex-1 overflow-hidden rounded-lg border border-border/50 bg-background",
            "shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)] dark:shadow-[inset_0_1px_2px_rgba(0,0,0,0.25)]"
          )}
        >
          <BaseFormAgGrid
            rowData={mockPriceBoard}
            columnDefs={columnDefs}
            autoFitColumns={false}
            pagination={false}
            className="min-h-45"
            gridOptions={{
              getRowId: (params: GetRowIdParams<MockPriceRow>) => params.data?.key ?? "",
              rowHeight: 30,
              headerHeight: 34,
            }}
          />
        </div>
      </div>
    </TradingPanelShell>
  );
}
