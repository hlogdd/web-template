"use client";

import React, { useMemo, useCallback, forwardRef, useContext } from "react";
import { AgGridReact } from "ag-grid-react";
import type { ColDef, GridOptions, GridReadyEvent } from "ag-grid-community";
import { ModuleRegistry, AllCommunityModule, PinnedRowModule } from "ag-grid-community";
import { useTranslation } from "react-i18next";
import { ThemeContext } from "../Providers/ThemeProvider";
import { AGLoadingOverlay } from "@/packages/components/AgLoadingOverlay";
import { cn } from "@/packages/lib/utils";

ModuleRegistry.registerModules([AllCommunityModule, PinnedRowModule]);

function BaseFormAgGridInner<T>({ rowData, columnDefs, gridOptions, onGridReady, autoFitColumns = true, className, ...agGridEvents }: any, ref: React.Ref<AgGridReact<T>>) {
  const { t } = useTranslation();
  const { theme } = useContext(ThemeContext);

  const defaultColDef = useMemo<ColDef>(
    () => ({
      sortable: true,
      resizable: true,
      filter: true,
      cellStyle: { textAlign: "center" },
      headerClass: "font-semibold",
      minWidth: 90,
      flex: 1,
    }),
    []
  );

  const mergedGridOptions = useMemo<GridOptions<T>>(
    () => ({
      animateRows: true,
      ...gridOptions,
    }),
    [gridOptions]
  );

  const handleGridReady = useCallback(
    (params: GridReadyEvent<T>) => {
      autoFitColumns && setTimeout(() => params.api.sizeColumnsToFit(), 100);
      onGridReady?.(params);
    },
    [autoFitColumns, onGridReady]
  );

  return (
    <div className={cn("w-full h-full", className)}>
      <AgGridReact<T>
        ref={ref}
        rowData={rowData}
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        gridOptions={mergedGridOptions}
        onGridReady={handleGridReady}
        loadingOverlayComponent={AGLoadingOverlay}
        overlayNoRowsTemplate={`<span>${t("Common.KhongCoDuLieuDeHienThi")}</span>`}
        themeMode={theme}
        {...agGridEvents}
      />
    </div>
  );
}

export const BaseFormAgGrid = forwardRef(BaseFormAgGridInner);
export default BaseFormAgGrid;
