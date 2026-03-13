"use client";

import { useState } from "react";
import MarketTabs from "./MarketTabs";
import StockPriceGrid from "./StockPriceGrid";
import { generateStockData, STOCK_CATEGORIES } from "../utils/mockData";
import StockDetailModal from "./StockDetailModal";

export default function FinanceIBoard() {
  const [activeTab, setActiveTab] = useState<keyof typeof STOCK_CATEGORIES>("HOSE");
  const [rowData, setRowData] = useState(generateStockData("HOSE", 30));
  const [selectedStock, setSelectedStock] = useState<any>(null);

  const handleTabChange = (key: string) => {
    const categoryKey = key as keyof typeof STOCK_CATEGORIES;
    setActiveTab(categoryKey);
    
    // Generate different count based on category
    const count = ["HOSE", "BANK", "REALESTATE"].includes(key) ? 30 : 
                  ["HNX", "SECURITIES", "STEEL"].includes(key) ? 20 : 15;
    
    setRowData(generateStockData(categoryKey, count));
  };

  // const tabItems = Object.entries(STOCK_CATEGORIES).map(([key, value]) => ({
  //   key,
  //   label: value.name,
  // }));

  return (
    <div className="w-full h-full flex flex-col bg-card">
      <div className="flex-none">
        <MarketTabs activeTab={activeTab} onTabChange={handleTabChange} />
      </div>
      <div className="flex-1 min-h-0">
        <StockPriceGrid rowData={rowData} onStockClick={(stock) => setSelectedStock(stock)} />
      </div>

      <StockDetailModal 
        isOpen={!!selectedStock} 
        onClose={() => setSelectedStock(null)} 
        stockData={selectedStock} 
      />
    </div>
  );
}
