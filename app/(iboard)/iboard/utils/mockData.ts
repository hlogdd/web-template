// Stock categories
export const STOCK_CATEGORIES = {
  HOSE: { name: "HOSE", stocks: ["VIC", "VHM", "VCB", "VNM", "HPG", "MSN", "MWG", "FPT", "SSI", "VND"] },
  HNX: { name: "HNX", stocks: ["PVS", "SHS", "VCS", "CEO", "NVB", "PVI", "VGC", "TNG", "DTD", "HUT"] },
  UPCOM: { name: "UPCOM", stocks: ["MCK", "BSR", "VTP", "DNP", "DBC", "HTP", "VTB", "PAN", "SFI", "VGS"] },
  BANK: { name: "Ngân hàng", stocks: ["VCB", "BID", "CTG", "MBB", "TCB", "VPB", "ACB", "STB", "HDB", "TPB"] },
  SECURITIES: { name: "Chứng khoán", stocks: ["SSI", "VND", "VCI", "HCM", "FTS", "MBS", "VIX", "SHS", "BSI", "AGR"] },
  REALESTATE: { name: "Bất động sản", stocks: ["VHM", "VIC", "NVL", "DXG", "PDR", "KDH", "DIG", "HDG", "NLG", "CEO"] },
  STEEL: { name: "Thép", stocks: ["HPG", "HSG", "NKG", "POM", "VGS", "TLH", "DTL", "SMC", "VIS", "TNA"] },
  OIL_GAS: { name: "Dầu khí", stocks: ["PVD", "PVS", "PVC", "PVT", "PVB", "PVG", "BSR", "PXS", "PVX", "PVP"] },
  RETAIL: { name: "Bán lẻ", stocks: ["MWG", "FRT", "PNJ", "DGW", "VGC", "SFI", "PET", "CNG", "HAX", "VCS"] },
  TECH: { name: "Công nghệ", stocks: ["FPT", "CMG", "VGI", "SAM", "ELC", "ITD", "CMT", "SGT", "VNZ", "ICT"] },
  FOOD: { name: "Thực phẩm", stocks: ["VNM", "MSN", "SAB", "VHC", "MCH", "KDC", "QNS", "SBT", "BBC", "VCF"] },
  PHARMA: { name: "Dược phẩm", stocks: ["DHG", "DMC", "IMP", "DBD", "DCL", "PME", "TRA", "DVN", "DP3", "DHT"] },
};

// Generate mock stock data
export function generateStockData(category: keyof typeof STOCK_CATEGORIES, count: number = 30) {
  const categoryData = STOCK_CATEGORIES[category];
  const stocks = categoryData.stocks;
  
  return Array.from({ length: count }).map((_, i) => {
    const code = stocks[i % stocks.length] + (i >= stocks.length ? (i - stocks.length + 1) : '');
    const tc = 10000 + Math.floor(Math.random() * 90000); // 10k - 100k
    const ceil = Math.round(tc * 1.07);
    const floor = Math.round(tc * 0.93);
    const matchPrice = tc + Math.floor(Math.random() * (tc * 0.14) - tc * 0.07); // ±7%
    
    return {
      code,
      tc,
      ceil,
      floor,
      
      bid3: matchPrice - 300,
      bidVol3: Math.floor(Math.random() * 500) * 100,
      bid2: matchPrice - 200,
      bidVol2: Math.floor(Math.random() * 500) * 100,
      bid1: matchPrice - 100,
      bidVol1: Math.floor(Math.random() * 500) * 100,

      matchPrice,
      matchVol: Math.floor(Math.random() * 1000) * 100,
      change: matchPrice - tc,
      changePercent: ((matchPrice - tc) / tc) * 100,

      ask1: matchPrice + 100,
      askVol1: Math.floor(Math.random() * 500) * 100,
      ask2: matchPrice + 200,
      askVol2: Math.floor(Math.random() * 500) * 100,
      ask3: matchPrice + 300,
      askVol3: Math.floor(Math.random() * 500) * 100,
      
      totalVol: Math.floor(Math.random() * 10000) * 100,
      totalValue: Math.floor(Math.random() * 100000) * 1000000,
      high: matchPrice + Math.floor(Math.random() * 500),
      low: matchPrice - Math.floor(Math.random() * 500),
      avg: matchPrice,
      
      foreign: Math.floor(Math.random() * 1000) * 100,
      room: Math.floor(Math.random() * 5000) * 100,
    };
  });
}
