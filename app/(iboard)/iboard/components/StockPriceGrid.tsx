"use client";

import { useCallback, useMemo, useRef } from "react";
import { ColDef, GridReadyEvent, CellClassParams, ValueFormatterParams } from "ag-grid-community";
import type { AgGridReact } from "ag-grid-react";
import BaseFormAgGrid from "@/packages/core/BaseComponent/BaseFormAGGrid";

const PRICE_FIELDS = ["bid3", "bid2", "bid1", "matchPrice", "ask1", "ask2", "ask3"];
const VOL_FIELDS = ["bidVol3", "bidVol2", "bidVol1", "matchVol", "askVol1", "askVol2", "askVol3"];

// Format number with thousand separators
const formatNum = (value: number | string | null | undefined, decimals: number = 0): string => {
  if (value === null || value === undefined || value === '') return '0';
  const num = typeof value === 'string' ? parseFloat(value) : value;
  if (isNaN(num)) return '0';
  return num.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

// Volume formatter (divide by 100)
const volumeFormatter = (params: ValueFormatterParams) => {
  if (!params.value) return '0';
  return formatNum(params.value / 100, 0);
};

// Price cell class based on reference price
const getPriceCellClass = (params: CellClassParams) => {
  if (!params.value || !params.data) return '';
  const { tc, ceil, floor } = params.data;
  
  if (params.value >= ceil) return '!text-purple-500 font-bold';
  if (params.value <= floor) return '!text-cyan-500 font-bold';
  if (params.value > tc) return '!text-green-500 font-semibold';
  if (params.value < tc) return '!text-red-500 font-semibold';
  return '!text-yellow-600 font-semibold';
};

interface StockPriceGridProps {
  rowData: any[];
}

export default function StockPriceGrid({ rowData }: StockPriceGridProps) {
  const gridRef = useRef<AgGridReact<any>>(null);

  const columnDefs = useMemo<ColDef[]>(() => [
    { 
      field: "code", 
      headerName: "Mã CK", 
      pinned: "left", 
      width: 90,
      cellClass: "!font-bold",
      cellStyle: { textAlign: "left", paddingLeft: "8px" }
    },
    { 
      field: "tc", 
      headerName: "TC",
      width: 75,
      cellClass: "!bg-muted !text-yellow-500 !font-semibold",
      valueFormatter: (p: ValueFormatterParams) => formatNum(p.value)
    },
    { 
      field: "ceil", 
      headerName: "Trần",
      width: 75,
      cellClass: "!bg-muted !text-purple-500 !font-bold",
      valueFormatter: (p: ValueFormatterParams) => formatNum(p.value)
    },
    { 
      field: "floor", 
      headerName: "Sàn",
      width: 75,
      cellClass: "!bg-muted !text-cyan-500 !font-bold",
      valueFormatter: (p: ValueFormatterParams) => formatNum(p.value)
    },

    {
      headerName: "Dư mua",
      children: [
        { field: "bid3", headerName: "G3", width: 75, enableCellChangeFlash: true, cellClass: getPriceCellClass,
          valueFormatter: (p: ValueFormatterParams) => formatNum(p.value) },
        { field: "bidVol3", headerName: "KL3", width: 75, cellRenderer: "agAnimateShowChangeCellRenderer",
          valueFormatter: volumeFormatter, cellClass: "!text-green-500" },
        { field: "bid2", headerName: "G2", width: 75, enableCellChangeFlash: true, cellClass: getPriceCellClass,
          valueFormatter: (p: ValueFormatterParams) => formatNum(p.value) },
        { field: "bidVol2", headerName: "KL2", width: 75, cellRenderer: "agAnimateShowChangeCellRenderer",
          valueFormatter: volumeFormatter, cellClass: "!text-green-500" },
        { field: "bid1", headerName: "G1", width: 75, enableCellChangeFlash: true, cellClass: getPriceCellClass,
          valueFormatter: (p: ValueFormatterParams) => formatNum(p.value) },
        { field: "bidVol1", headerName: "KL1", width: 75, cellRenderer: "agAnimateShowChangeCellRenderer",
          valueFormatter: volumeFormatter, cellClass: "!text-green-500 !font-semibold" },
      ],
    },

    {
      headerName: "Khớp lệnh",
      children: [
        { 
          field: "matchPrice", 
          headerName: "Giá",
          width: 85,
          cellRenderer: "agAnimateSlideCellRenderer",
          cellClass: getPriceCellClass,
          cellStyle: { fontWeight: "bold" },
          valueFormatter: (p: ValueFormatterParams) => formatNum(p.value)
        },
        { 
          field: "matchVol", 
          headerName: "KL",
          width: 85,
          cellRenderer: "agAnimateShowChangeCellRenderer",
          valueFormatter: volumeFormatter,
          cellClass: "!font-semibold"
        },
        {
          field: "changePercent",
          headerName: "%",
          width: 75,
          cellClass: (p: CellClassParams) => {
            if (!p.value) return '';
            return p.value > 0 ? "!text-green-600 !font-bold" : 
                   p.value < 0 ? "!text-red-600 !font-bold" : 
                   "!text-yellow-600 !font-bold";
          },
          valueFormatter: (p: ValueFormatterParams) => {
            if (!p.value) return '0.00%';
            const sign = p.value > 0 ? '+' : '';
            return `${sign}${formatNum(p.value, 2)}%`;
          }
        },
      ],
    },

    {
      headerName: "Dư bán",
      children: [
        { field: "ask1", headerName: "G1", width: 75, enableCellChangeFlash: true, cellClass: getPriceCellClass,
          valueFormatter: (p: ValueFormatterParams) => formatNum(p.value) },
        { field: "askVol1", headerName: "KL1", width: 75, cellRenderer: "agAnimateShowChangeCellRenderer",
          valueFormatter: volumeFormatter, cellClass: "!text-red-500 !font-semibold" },
        { field: "ask2", headerName: "G2", width: 75, enableCellChangeFlash: true, cellClass: getPriceCellClass,
          valueFormatter: (p: ValueFormatterParams) => formatNum(p.value) },
        { field: "askVol2", headerName: "KL2", width: 75, cellRenderer: "agAnimateShowChangeCellRenderer",
          valueFormatter: volumeFormatter, cellClass: "!text-red-500" },
        { field: "ask3", headerName: "G3", width: 75, enableCellChangeFlash: true, cellClass: getPriceCellClass,
          valueFormatter: (p: ValueFormatterParams) => formatNum(p.value) },
        { field: "askVol3", headerName: "KL3", width: 75, cellRenderer: "agAnimateShowChangeCellRenderer",
          valueFormatter: volumeFormatter, cellClass: "!text-red-500" },
      ],
    },
    
    {
      headerName: "Thông tin khác",
      children: [
        { 
          field: "totalVol", 
          headerName: "Tổng KL",
          width: 95,
          valueFormatter: volumeFormatter
        },
        { 
          field: "high", 
          headerName: "Cao",
          width: 75,
          cellClass: "!text-green-600 !font-semibold",
          valueFormatter: (p: ValueFormatterParams) => formatNum(p.value)
        },
        { 
          field: "low", 
          headerName: "Thấp",
          width: 75,
          cellClass: "!text-red-600 !font-semibold",
          valueFormatter: (p: ValueFormatterParams) => formatNum(p.value)
        },
        { 
          field: "avg", 
          headerName: "TB",
          width: 75,
          valueFormatter: (p: ValueFormatterParams) => formatNum(p.value)
        },
        { 
          field: "foreign", 
          headerName: "NN Mua",
          width: 85,
          valueFormatter: volumeFormatter,
          cellClass: "!text-blue-600"
        },
        { 
          field: "room", 
          headerName: "Room",
          width: 85,
          valueFormatter: volumeFormatter,
          cellClass: "!text-purple-600"
        },
      ],
    },
  ], []);

  const defaultColDef = useMemo<ColDef>(() => ({
    cellStyle: { textAlign: "right" },
  }), []);

  const onGridReady = useCallback((params: GridReadyEvent) => {
    const api = params.api;
    
    // Simulate real-time updates
    setInterval(() => {
      const rowCount = api.getDisplayedRowCount();
      if (!rowCount) return;

      for (let i = 0; i < 3; i++) {
        const rowIndex = Math.floor(Math.random() * rowCount);
        const rowNode = api.getDisplayedRowAtIndex(rowIndex);
        if (!rowNode) continue;

        const isPrice = Math.random() > 0.4;
        const fields = isPrice ? PRICE_FIELDS : VOL_FIELDS;
        const field = fields[Math.floor(Math.random() * fields.length)];

        if (field.includes("Vol")) {
          rowNode.setDataValue(field, Math.floor(Math.random() * 1000) * 100);
        } else {
          const base = rowNode.data.matchPrice || 30000;
          const next = base + (Math.floor(Math.random() * 5) - 2) * 100;
          rowNode.setDataValue(field, Math.max(next, 1000));
        }

        if (field === "matchPrice") {
          const tc = rowNode.data.tc || 30000;
          const change = rowNode.data.matchPrice - tc;
          rowNode.setDataValue("change", change);
          rowNode.setDataValue("changePercent", (change / tc) * 100);
        }
      }
    }, 300);
  }, []);

  return (
    <BaseFormAgGrid 
      ref={gridRef} 
      rowData={rowData} 
      columnDefs={columnDefs} 
      defaultColDef={defaultColDef} 
      onGridReady={onGridReady} 
      autoFitColumns={false}
      pagination={false}
      gridOptions={{
        rowHeight: 28,
        headerHeight: 32,
      }}
    />
  );
}
