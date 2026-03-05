import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type FontSize = "small" | "medium" | "large";

export const heightMap = {
  small: 24,
  medium: 32,
  large: 40,
};

export const fontSizeMap = {
  small: 11,
  medium: 12,
  large: 16,
};

export interface AccountInfo {
  _id: string;
  accountCode: string;
  accountName: string;
  total: number;
  DWDS: number;
  IMR: number;
  IMRTemp: number;
  TDDS: number;
  depositAmount: number;
  tempDepositAmount: number;
  additionalDepositAmount: number;
  fee: number;
  tax: number;
  pendingAmount: number;
  tempAvailableBalance: number;
  availableBalance: number;
  currentBalance: number;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface UserInfo {
  id: string;
  username: string;
  email: string;
  changePassword: boolean;
  accountType: string;
  tokenExpiration: number;
  token: string;
  memberCode?: string | null;
  brokerCode?: string | null;
  platform?: string | null;
}

interface ChangePassModalState {
  isOpen: boolean;
  data: any;
}

interface ChangePinModalState {
  isOpen: boolean;
  data: any;
}

interface LayoutState {
  modelJson: any | null;
  accountCode: string | null;
  accountName: string | null;
  accountInfor: AccountInfo | null;
  userInfor: UserInfo | null;
  fontSize: FontSize;
  selectedTabId: string | null;
  isModalChangePass: ChangePassModalState;
  isModalChangePin: ChangePinModalState;
  tradingDay: string | null
}

const getInitialFontSize = (): FontSize => {
  if (typeof window !== "undefined") {
    return (localStorage.getItem("fontSize") as FontSize) || "medium";
  }
  return "medium";
};

const initialState: LayoutState = {
  modelJson: null,
  accountCode: "",
  accountName: "",
  accountInfor: null,
  userInfor: null,
  fontSize: getInitialFontSize(),
  selectedTabId: null,
  isModalChangePass: {
    isOpen: false,
    data: null,
  },
  isModalChangePin: {
    isOpen: false,
    data: null,
  },
  tradingDay: null
};

const layoutSlice = createSlice({
  name: "layout",
  initialState,
  reducers: {
    setModelJson(state, action: PayloadAction<any>) {
      state.modelJson = action.payload;
    },

    addTab(state, action: PayloadAction<{ key: string }>) {
      if (!state.modelJson) return;

      const { key } = action.payload;
      const allTabs: any[] = [];
      const traverse = (node: any) => {
        if (node.type === "tab" && node.id === key) allTabs.push(node);
        if (node.children) node.children.forEach(traverse);
      };
      traverse(state.modelJson.layout);

      const nameMap: Record<string, string> = {
        Delivery: "Giao nhận",
        PriceBoard: "Bảng chào giá",
        TradeMngmt: "QL Giao dịch",
        SetOrder: "Đặt lệnh",
        AccountMngmt: "QL Tài khoản",
        CommodityList: "Hàng hóa",
        OrderMngmt: "QL Lệnh",
        Report: "Báo cáo",
      };

      if (allTabs.length === 0) {
        const mainLeft = state.modelJson.layout.children.find((c: any) => c.id === "main-left");
        if (mainLeft) {
          mainLeft.children.push({
            id: key,
            name: nameMap[key] || key,
            component: key,
            type: "tab"
          });
        }
      }

      state.selectedTabId = key;
    },

    setFontSize(state, action: PayloadAction<FontSize>) {
      state.fontSize = action.payload;

      if (typeof window !== "undefined") {
        document.documentElement.setAttribute("data-font-size", action.payload);
        localStorage.setItem("fontSize", action.payload);
      }
    },

    setAccountCode(state, action: PayloadAction<string>) {
      state.accountCode = action.payload;
    },
    setAccountName(state, action: PayloadAction<string>) {
      state.accountName = action.payload;
    },
    setAccountInfor(state, action: PayloadAction<AccountInfo>) {
      state.accountInfor = action.payload;
    },
    setSelectedTabId(state, action: PayloadAction<string | null>) {
      state.selectedTabId = action.payload;
    },

    setUserInfor(state, action: PayloadAction<UserInfo>) {
      state.userInfor = action.payload;
    },

    openModalChangePass: (state, action: PayloadAction<{}>) => {
      state.isModalChangePass.isOpen = true;
    },
    closeModalChangePass: (state) => {
      state.isModalChangePass.isOpen = false;

      if (state.userInfor) {
        state.userInfor.changePassword = false;
      }

      if (typeof window !== "undefined") {
        const raw = localStorage.getItem("userInfo");
        if (raw) {
          const user = JSON.parse(raw);
          user.changePassword = false;
          localStorage.setItem("userInfo", JSON.stringify(user));
        }
      }
    },

    openModalChangePin: (state, action: PayloadAction<{}>) => {
      state.isModalChangePin.isOpen = true;
    },
    closeModalChangePin: (state) => {
      state.isModalChangePin.isOpen = false;
    },

    logout(state) {
      state.userInfor = null;
      state.accountCode = "";
      state.accountName = "";
      state.accountInfor = null;
      state.selectedTabId = null;
      state.modelJson = null;
      state.isModalChangePass.isOpen = false;
      state.isModalChangePin.isOpen = false;
      state.userInfor = null
    },

    setTradingDay: (state, action: PayloadAction<any>) => {
      state.tradingDay = action.payload;
    },
  },
});

export const { setModelJson, addTab, setFontSize, setAccountCode, setAccountName, setUserInfor, setAccountInfor, setSelectedTabId, openModalChangePass, closeModalChangePass, openModalChangePin, closeModalChangePin, logout, setTradingDay } = layoutSlice.actions;
export default layoutSlice.reducer;
