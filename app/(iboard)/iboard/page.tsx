"use client";

import FinanceIBoard from "./components/Finance";
import MarketOverviewHighcharts from "./components/MarketOverviewHighcharts";

export default function IBoardPage() {
  return (
    <div className="h-[calc(100vh-56px)]">
      <MarketOverviewHighcharts />
      <FinanceIBoard />
    </div>
  );
}
