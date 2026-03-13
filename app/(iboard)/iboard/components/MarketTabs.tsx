import React, { useMemo, useState } from "react";
import { Dropdown, AutoComplete, Input, MenuProps } from "antd";
import { Search, ChevronDown, LayoutGrid } from "lucide-react";
import { STOCK_CATEGORIES } from "../utils/mockData";

interface MarketTabsProps {
  activeTab: string;
  onTabChange: (key: string) => void;
}

export default function MarketTabs({ activeTab, onTabChange }: MarketTabsProps) {
  const [searchValue, setSearchValue] = useState("");

  // Options for AutoComplete Search
  const searchOptions = useMemo(() => {
    const allStocks = Array.from(
      new Set(Object.values(STOCK_CATEGORIES).flatMap((c) => c.stocks))
    ).sort();
    return allStocks.map((code) => ({
      value: code,
      label: (
        <div className="flex justify-between items-center">
          <span className="font-bold text-primary">{code}</span>
          <span className="text-[10px] text-muted-foreground ml-2">Công ty CP {code}</span>
        </div>
      ),
    }));
  }, []);

  // VN30 Dropdown items
  const vn30Items: MenuProps['items'] = [
    { key: 'VN30', label: 'VN30' },
    { key: 'VN100', label: 'VN100' },
    { key: 'VNMID', label: 'VNMID' },
    { key: 'VNFEAD', label: 'VNFEAD' },
  ];

  // Lô Lẻ Dropdown items
  const oddLotItems: MenuProps['items'] = [
    { key: 'ODD_HSX', label: 'HSX' },
    { key: 'ODD_HNX', label: 'HNX' },
    { key: 'ODD_UPCOM', label: 'UPCOM' },
  ];

  // Mega Menu for Phân Loại (Phân mục theo ngành)
  const megaMenu = (
    <div className="bg-card w-[500px] border shadow-2xl p-4 rounded flex gap-4 z-50">
      <div className="flex-1">
        <h3 className="text-xs font-bold text-muted-foreground mb-3 uppercase tracking-wider border-b pb-2">Ngành Nghề</h3>
        <ul className="grid grid-cols-2 gap-x-2 gap-y-1">
          {["BANK", "SECURITIES", "REALESTATE", "STEEL", "OIL_GAS", "RETAIL", "TECH", "FOOD", "PHARMA"].map((cat) => (
            STOCK_CATEGORIES[cat as keyof typeof STOCK_CATEGORIES] && (
              <li key={cat}>
                <button
                  className={`w-full text-left px-3 py-2 rounded text-xs transition-colors border border-transparent ${
                    activeTab === cat 
                      ? 'bg-primary/10 text-primary font-bold border-primary/20' 
                      : 'hover:bg-muted text-foreground'
                  }`}
                  onClick={() => onTabChange(cat)}
                >
                  {STOCK_CATEGORIES[cat as keyof typeof STOCK_CATEGORIES].name}
                </button>
              </li>
            )
          ))}
        </ul>
      </div>
    </div>
  );

  const TabButton = ({ label, tabKey, isActive }: { label: React.ReactNode, tabKey?: string, isActive?: boolean }) => {
    return (
      <button
        onClick={() => tabKey && onTabChange(tabKey)}
        className={`flex items-center gap-1.5 px-3 py-2 text-sm! font-semibold! whitespace-nowrap transition-colors border-b-2
          ${isActive 
            ? "border-primary text-primary" 
            : "border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/50"
          }
        `}
      >
        {label}
      </button>
    );
  };

  const isVn30GroupActive = ['VN30', 'VN100', 'VNMID', 'VNFEAD'].includes(activeTab);
  const isOddLotGroupActive = ['ODD_HSX', 'ODD_HNX', 'ODD_UPCOM'].includes(activeTab);
  const isMegaMenuGroupActive = ["BANK", "SECURITIES", "REALESTATE", "STEEL", "OIL_GAS", "RETAIL", "TECH", "FOOD", "PHARMA"].includes(activeTab);

  return (
    <div className="flex items-center gap-1 px-2 border-b bg-card min-h-[44px]">
      
      {/* 1. Search Input (Left) */}
      <div className="w-[200px] shrink-0 mr-2 py-1">
        <AutoComplete
          options={searchOptions}
          value={searchValue}
          onChange={setSearchValue}
          onSelect={(val) => {
            setSearchValue("");
          }}
          className="w-full"
          filterOption={(inputValue, option) =>
            option!.value.toUpperCase().includes(inputValue.toUpperCase())
          }
        >
          <Input
            prefix={<Search size={14} className="text-muted-foreground mr-1" />}
            placeholder="Tìm mã CK..."
            variant="filled"
            className="rounded text-xs bg-muted"
            size="small"
          />
        </AutoComplete>
      </div>

      <div className="w-px h-5 bg-border mx-1 shrink-0" />

      {/* 2. Tabs */}
      <div className="flex flex-1 overflow-x-auto no-scrollbar items-center">
        
        {/* VN30 Dropdown */}
        <Dropdown 
          menu={{ 
            items: vn30Items, 
            onClick: (e) => onTabChange(e.key),
            selectedKeys: [activeTab]
          }} 
          trigger={['click']}
        >
          <div>
            <TabButton 
              label={<>{(vn30Items.find(i => (i as any)?.key === activeTab) as any)?.label || 'VN30'} <ChevronDown size={14} /></>} 
              isActive={isVn30GroupActive} 
            />
          </div>
        </Dropdown>

        {/* Static Tabs */}
        <TabButton label="HSX" tabKey="HOSE" isActive={activeTab === 'HOSE'} />
        <TabButton label="HNX" tabKey="HNX" isActive={activeTab === 'HNX'} />
        <TabButton label="UPCOM" tabKey="UPCOM" isActive={activeTab === 'UPCOM'} />
        <TabButton label="Phái sinh" tabKey="PHAISINH" isActive={activeTab === 'PHAISINH'} />

        {/* Lô Lẻ Dropdown */}
        <Dropdown 
          menu={{ 
            items: oddLotItems, 
            onClick: (e) => onTabChange(e.key),
            selectedKeys: [activeTab]
          }} 
          trigger={['click']}
        >
          <div>
            <TabButton 
              label={<>Lô lẻ <ChevronDown size={14} /></>} 
              isActive={isOddLotGroupActive} 
            />
          </div>
        </Dropdown>

        {/* Phân loại Mega Menu */}
        <Dropdown dropdownRender={() => megaMenu} trigger={['click']} placement="bottomLeft">
          <div>
            <TabButton 
              label={<>Phân loại <ChevronDown size={14}/></>} 
              isActive={isMegaMenuGroupActive} 
            />
          </div>
        </Dropdown>

      </div>
    </div>
  );
}
