"use client";

import dynamic from "next/dynamic";

const FinanceIBoard = dynamic(() => import("./components/Finance"), { 
  ssr: false,
  loading: () => <div className="h-full w-full flex items-center justify-center text-muted-foreground text-sm">Đang tải bảng giá...</div>
});

const MarketOverviewHighcharts = dynamic(() => import("./components/MarketOverviewHighcharts"), { 
  ssr: false,
  loading: () => <div className="h-[74px] w-full flex items-center justify-center text-muted-foreground text-xs bg-background p-3">Đang tải biểu đồ thị trường...</div>
});

export default function IBoardPage() {
  return (
    <div className="h-[calc(100vh-56px)] flex flex-col overflow-hidden">
      <div className="shrink-0">
        <MarketOverviewHighcharts />
      </div>
      <div className="flex-1 min-h-0">
        <FinanceIBoard />
      </div>
    </div>
  );
}
