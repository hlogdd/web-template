export interface MockPriceRow {
  key: string;
  symbol: string;
  name: string;
  ref: number;
  ceil: number;
  floor: number;
  last: number;
  changePct: number;
  bid1: number;
  bid1Vol: number;
  ask1: number;
  ask1Vol: number;
  totalVol: number;
}

export interface MockOrderRow {
  key: string;
  id: string;
  symbol: string;
  side: "Mua" | "Bán";
  type: string;
  qty: number;
  price: number | null;
  status: string;
  placedAt: string;
}

export interface MockTradeRow {
  key: string;
  id: string;
  symbol: string;
  side: "Mua" | "Bán";
  qty: number;
  price: number;
  fee: number;
  executedAt: string;
  contractName: string;
  linkedOrderId: string;
  valueGross: number;
  tax: number;
  valueNet: number;
  channel: string;
  session: string;
}

export const mockPriceBoard: MockPriceRow[] = [
  {
    key: "1",
    symbol: "41I1FB26",
    name: "Cà phê Robusta T3/26",
    ref: 2450,
    ceil: 2695,
    floor: 2205,
    last: 2488,
    changePct: 1.55,
    bid1: 2485,
    bid1Vol: 120,
    ask1: 2490,
    ask1Vol: 85,
    totalVol: 4520,
  },
  {
    key: "2",
    symbol: "41I1FC26",
    name: "Cà phê Robusta T5/26",
    ref: 2510,
    ceil: 2761,
    floor: 2259,
    last: 2495,
    changePct: -0.6,
    bid1: 2492,
    bid1Vol: 64,
    ask1: 2498,
    ask1Vol: 110,
    totalVol: 2890,
  },
  {
    key: "3",
    symbol: "41I1FD26",
    name: "Cà phê Robusta T7/26",
    ref: 2535,
    ceil: 2788,
    floor: 2282,
    last: 2550,
    changePct: 0.59,
    bid1: 2548,
    bid1Vol: 42,
    ask1: 2552,
    ask1Vol: 55,
    totalVol: 1765,
  },
  {
    key: "4",
    symbol: "71I1FB26",
    name: "Đường thô T3/26",
    ref: 18.2,
    ceil: 20.02,
    floor: 16.38,
    last: 18.45,
    changePct: 1.37,
    bid1: 18.42,
    bid1Vol: 200,
    ask1: 18.48,
    ask1Vol: 150,
    totalVol: 12040,
  },
];

export const mockOrders: MockOrderRow[] = [
  {
    key: "o1",
    id: "ORD-240501-001",
    symbol: "41I1FB26",
    side: "Mua",
    type: "LO",
    qty: 5,
    price: 2485,
    status: "Chờ khớp",
    placedAt: "2026-05-04 09:12:08",
  },
  {
    key: "o2",
    id: "ORD-240501-002",
    symbol: "41I1FC26",
    side: "Bán",
    type: "LO",
    qty: 3,
    price: 2500,
    status: "Chờ khớp",
    placedAt: "2026-05-04 09:15:22",
  },
  {
    key: "o3",
    id: "ORD-240430-088",
    symbol: "41I1FB26",
    side: "Mua",
    type: "ATO",
    qty: 2,
    price: null,
    status: "Đã khớp một phần",
    placedAt: "2026-05-03 14:40:00",
  },
  {
    key: "o4",
    id: "ORD-240429-041",
    symbol: "71I1FB26",
    side: "Bán",
    type: "LO",
    qty: 10,
    price: 18.5,
    status: "Đã hủy",
    placedAt: "2026-05-02 11:05:33",
  },
];

export const mockTrades: MockTradeRow[] = [
  {
    key: "t1",
    id: "TR-900112",
    symbol: "41I1FB26",
    side: "Mua",
    qty: 2,
    price: 2488,
    fee: 12440,
    executedAt: "2026-05-04 09:18:01",
    contractName: "Cà phê Robusta T3/26",
    linkedOrderId: "ORD-240501-001",
    valueGross: 4976000,
    tax: 99520,
    valueNet: 4876480,
    channel: "Web trading",
    session: "Liên tục",
  },
  {
    key: "t2",
    id: "TR-900111",
    symbol: "41I1FB26",
    side: "Bán",
    qty: 1,
    price: 2485,
    fee: 6212,
    executedAt: "2026-05-04 09:17:55",
    contractName: "Cà phê Robusta T3/26",
    linkedOrderId: "ORD-240501-002",
    valueGross: 2485000,
    tax: 49700,
    valueNet: 2435300,
    channel: "Web trading",
    session: "Liên tục",
  },
  {
    key: "t3",
    id: "TR-899876",
    symbol: "41I1FC26",
    side: "Mua",
    qty: 4,
    price: 2495,
    fee: 24950,
    executedAt: "2026-05-03 15:22:10",
    contractName: "Cà phê Robusta T5/26",
    linkedOrderId: "ORD-240430-088",
    valueGross: 9980000,
    tax: 199600,
    valueNet: 9780400,
    channel: "Mobile",
    session: "Liên tục",
  },
  {
    key: "t4",
    id: "TR-899820",
    symbol: "71I1FB26",
    side: "Bán",
    qty: 20,
    price: 18.45,
    fee: 18450,
    executedAt: "2026-05-03 10:08:44",
    contractName: "Đường thô T3/26",
    linkedOrderId: "ORD-240429-041",
    valueGross: 369000,
    tax: 7380,
    valueNet: 361620,
    channel: "Web trading",
    session: "ATO",
  },
];

export const mockSymbols = mockPriceBoard.map((r) => ({
  label: `${r.symbol} — ${r.name}`,
  value: r.symbol,
}));
