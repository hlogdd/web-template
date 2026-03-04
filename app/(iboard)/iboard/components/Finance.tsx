"use client";

import React, { useCallback, useMemo, useRef, useState } from "react";
import { ColDef, GridReadyEvent } from "ag-grid-community";
import type { AgGridReact } from "ag-grid-react";
import BaseFormAgGrid from "@/packages/core/BaseComponent/BaseFormAGGrid";
import { formatNumber } from "@/packages/utils/formatNumber";

const PRICE_FIELDS = [
  "bid3","bid2","bid1",
  "matchPrice",
  "ask1","ask2","ask3",
];

const VOL_FIELDS = [
  "bidVol3","bidVol2","bidVol1",
  "matchVol",
  "askVol1","askVol2","askVol3",
];


function createRowData() {
  return Array.from({ length: 30 }).map((_, i) => ({
    code: "SSI",
    tc: 30500,
    ceil: 32700,
    floor: 28300,

    bid3: 30100,
    bidVol3: Math.floor(Math.random() * 500),
    bid2: 30200,
    bidVol2: Math.floor(Math.random() * 500),
    bid1: 30300,
    bidVol1: Math.floor(Math.random() * 500),

    matchPrice: 30400,
    matchVol: Math.floor(Math.random() * 1000),
    change: Math.floor(Math.random() * 10 - 5),

    ask1: 30500,
    askVol1: Math.floor(Math.random() * 500),
    ask2: 30600,
    askVol2: Math.floor(Math.random() * 500),
    ask3: 30700,
    askVol3: Math.floor(Math.random() * 500),
  }));
}

export default function FinanceIBoard() {
  const gridRef = useRef<AgGridReact<any>>(null);
  const [rowData, setRowData] = useState(createRowData());

  const columnDefs = useMemo<ColDef[]>(
    () => [
      { field: "code", headerName: "Mã", pinned: "left", width: 80 },

      { field: "tc", headerName: "TC" },
      { field: "ceil", headerName: "Trần", cellClass: "text-red-500" },
      { field: "floor", headerName: "Sàn", cellClass: "text-blue-500" },

      {
        headerName: "Dư mua",
        children: [
          { field: "bid3", headerName: "Mua 3", enableCellChangeFlash: true },
          { field: "bidVol3", headerName: "KL3", cellRenderer: "agAnimateShowChangeCellRenderer" },
          { field: "bid2", headerName: "Mua 2", enableCellChangeFlash: true },
          { field: "bidVol2", headerName: "KL2", cellRenderer: "agAnimateShowChangeCellRenderer" },
          { field: "bid1", headerName: "Mua 1", enableCellChangeFlash: true },
          { field: "bidVol1", headerName: "KL1", cellRenderer: "agAnimateShowChangeCellRenderer" },
        ],
      },

      {
        headerName: "Khớp lệnh",
        children: [
          { field: "matchPrice", headerName: "Giá", cellRenderer: "agAnimateSlideCellRenderer" },
          { field: "matchVol", headerName: "KL", cellRenderer: "agAnimateShowChangeCellRenderer" },
          {
            field: "change",
            headerName: "+/-",
            cellClass: (p: any) => (p.value > 0 ? "text-green-500" : p.value < 0 ? "text-red-500" : "text-yellow-400"),
          },
        ],
      },

      {
        headerName: "Dư bán",
        children: [
          { field: "ask1", headerName: "Bán 1", enableCellChangeFlash: true },
          { field: "askVol1", headerName: "KL1", cellRenderer: "agAnimateShowChangeCellRenderer" },
          { field: "ask2", headerName: "Bán 2", enableCellChangeFlash: true },
          { field: "askVol2", headerName: "KL2", cellRenderer: "agAnimateShowChangeCellRenderer" },
          { field: "ask3", headerName: "Bán 3", enableCellChangeFlash: true },
          { field: "askVol3", headerName: "KL3", cellRenderer: "agAnimateShowChangeCellRenderer" },
        ],
      },
    ],
    []
  );

  const defaultColDef = useMemo<ColDef>(
    () => ({
      flex: 1,
      cellClass: "text-right font-medium",
      valueFormatter: (params) => formatNumber(params.value || 0),
    }),
    []
  );

  const onGridReady = useCallback((params: GridReadyEvent) => {
  const api = params.api;

  setInterval(() => {
    const rowCount = api.getDisplayedRowCount();
    if (!rowCount) return;

    for (let i = 0; i < 3; i++) {
      const rowIndex = Math.floor(Math.random() * rowCount);
      const rowNode = api.getDisplayedRowAtIndex(rowIndex);
      if (!rowNode) continue;

      // random loại cập nhật: giá hoặc khối lượng
      const isPrice = Math.random() > 0.4;
      const fields = isPrice ? PRICE_FIELDS : VOL_FIELDS;
      const field = fields[Math.floor(Math.random() * fields.length)];

      if (field.includes("Vol")) {
        rowNode.setDataValue(field, Math.floor(Math.random() * 1000));
      } else {
        const base = rowNode.data.matchPrice || 30000;
        const next = base + (Math.floor(Math.random() * 5) - 2) * 100;
        rowNode.setDataValue(field, Math.max(next, 1000));
      }

      // update +/- khi khớp
      if (field === "matchPrice") {
        const tc = rowNode.data.tc || 30000;
        rowNode.setDataValue("change", Math.round((rowNode.data.matchPrice - tc) / 100));
      }
    }
  }, 300);
}, []);


  return (
    <div className="w-full h-full">
      <BaseFormAgGrid ref={gridRef} rowData={rowData} columnDefs={columnDefs} defaultColDef={defaultColDef} onGridReady={onGridReady} autoFitColumns pagination={false} />
    </div>
  );
}
