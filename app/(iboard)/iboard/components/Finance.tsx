"use client";

import { useState } from "react";
import { Tabs } from "antd";
import StockPriceGrid from "./StockPriceGrid";
import { generateStockData, STOCK_CATEGORIES } from "../utils/mockData";

export default function FinanceIBoard() {
  const [activeTab, setActiveTab] = useState<keyof typeof STOCK_CATEGORIES>("HOSE");
  const [rowData, setRowData] = useState(generateStockData("HOSE", 30));

  const handleTabChange = (key: string) => {
    const categoryKey = key as keyof typeof STOCK_CATEGORIES;
    setActiveTab(categoryKey);
    
    // Generate different count based on category
    const count = ["HOSE", "BANK", "REALESTATE"].includes(key) ? 30 : 
                  ["HNX", "SECURITIES", "STEEL"].includes(key) ? 20 : 15;
    
    setRowData(generateStockData(categoryKey, count));
  };

  const tabItems = Object.entries(STOCK_CATEGORIES).map(([key, value]) => ({
    key,
    label: value.name,
  }));

  return (
    <div className="w-full h-full flex flex-col bg-card">
      <div className="flex items-center px-2">
        <Tabs 
          activeKey={activeTab} 
          onChange={handleTabChange} 
          items={tabItems}
          size="small"
          className="flex-1 m-0!"
        />
      </div>
      <div className="flex-1 min-h-0">
        <StockPriceGrid rowData={rowData} />
      </div>
    </div>
  );
}
