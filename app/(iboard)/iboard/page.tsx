"use client";

import FinanceIBoard from "./components/Finance";
import MarketOverviewHighcharts from "./components/MarketOverviewHighcharts";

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
