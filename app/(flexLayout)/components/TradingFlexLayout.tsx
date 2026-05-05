"use client";

import * as FlexLayout from "flexlayout-react";
import { Layout, Model, type IJsonModel, type TabNode } from "flexlayout-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import "./trading-desk.css";
import OrdersPanel from "./OrdersPanel";
import PlaceOrderPanel from "./PlaceOrderPanel";
import PriceBoardPanel from "./PriceBoardPanel";
import TradesPanel from "./TradesPanel";
import { useTranslation } from "react-i18next";

const global: IJsonModel["global"] = {
  tabEnableClose: false,
  tabEnableRename: false,
  tabSetEnableMaximize: true,
};

function tab(name: string, component: string) {
  return { type: "tab" as const, name, component, enableClose: false };
}

const layoutWide: IJsonModel = {
  global,
  borders: [],
  layout: {
    type: "row",
    weight: 100,
    children: [
      {
        type: "tabset",
        weight: 70,
        children: [tab("Bảng giá", "price-board"), tab("Quản lý lệnh", "orders"), tab("Quản lý giao dịch", "trades")],
      },
      {
        type: "tabset",
        weight: 30,
        children: [tab("Đặt lệnh", "place-order")],
      },
    ],
  },
};

const layoutNarrow: IJsonModel = {
  global,
  borders: [],
  layout: {
    type: "row",
    weight: 100,
    children: [
      {
        type: "tabset",
        weight: 100,
        children: [
          tab("Bảng giá", "price-board"),
          tab("Quản lý lệnh", "orders"),
          tab("Quản lý giao dịch", "trades"),
          tab("Đặt lệnh", "place-order"),
        ],
      },
    ],
  },
};

function factory(node: TabNode) {
  switch (node.getComponent()) {
    case "price-board":
      return <PriceBoardPanel />;
    case "orders":
      return <OrdersPanel />;
    case "trades":
      return <TradesPanel />;
    case "place-order":
      return <PlaceOrderPanel />;
    default:
      return (
        <div className="p-4 text-sm text-muted-foreground">
          Không rõ component: {node.getComponent()}
        </div>
      );
  }
}

export default function TradingFlexLayout() {
  const { t } = useTranslation();
  const [wide, setWide] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const apply = () => setWide(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const model = useMemo(() => Model.fromJson(wide ? layoutWide : layoutNarrow), [wide]);

  const onRenderTab = useCallback(
    (node: FlexLayout.TabNode, renderValues: FlexLayout.ITabRenderValues) => {
      const config = node.getId();
      
      if (config) {
        renderValues.content = (
          <div className="flex items-center gap-2 py-2 font-semibold text-primary">
            <span className="truncate">{t(node.getName())}</span>
          </div>
        );
      } else {
        renderValues.content = <span>{node.getName()}</span>;
      }
    },
    [] // Bỏ dependency [t] để tránh re-render khi i18n thay đổi
  );

  if (wide === null) {
    return (
      <div className="flex flex-1 items-center justify-center text-sm text-muted-foreground min-h-80">
        Đang tải bố cục…
      </div>
    );
  }

  return (
    <div className="trading-desk-scope flex flex-1 flex-col min-h-0 w-full">
      <div className="relative flex-1 min-h-105 w-full min-w-0">
        <Layout key={wide ? "lg" : "sm"} model={model} factory={factory} onRenderTab={onRenderTab}/>
      </div>
    </div>
  );
}
