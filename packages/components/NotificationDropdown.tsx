"use client";

import { useEffect, useRef, useState } from "react";
import { Dropdown, Tabs, Badge, Button, Spin, Checkbox } from "antd";
import { Bell, CheckCheck, Trash2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { RootState } from "../store";
import api from "../lib/axios";

export enum NotificationEnum {
  TRANSACTION = "transaction",
  MANAGEMENT = "management",
  SYSTEM = "system",
}
export async function handleGetListNotiCount(payload: { accountCode: string }) {
  const res = await api.get(`/noti/notification/statistics/${payload.accountCode}`);

  return res.data;
}

export async function handleDeleteNoti(ids: string[]) {
  const res = await api.delete(`/noti/notification/`, {
    data: { noti_id: ids },
  });

  return res.data;
}

export async function handleGetListNoti(payload: { accountCode: string; type: NotificationEnum; startRow: number; endRow: number }) {
  const res = await api.get(`/noti/notification/${payload.accountCode}/${payload.type}?startRow=${payload.startRow}&endRow=${payload.endRow}`);

  return res.data;
}

interface NotiItem {
  id: string;
  content: {
    msg: string;
    payload?: {
      type: string;
      id: string;
      offerOrder: any;
    };
  };
  seen: boolean;
  createdAt: string;
}

interface NotiCountPayload {
  transaction: number;
  management: number;
  system: number;
  unseenNoti: number;
  [key: string]: number;
}

const PAGE_SIZE = 20;

export default function NotificationDropdown() {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const accountCode = useSelector((state: RootState) => state.layout.accountCode);

  const [items, setItems] = useState<NotiItem[]>([]);
  const [activeTab, setActiveTab] = useState<NotificationEnum>(NotificationEnum.TRANSACTION);
  const [tabBadgeCounts, setTabBadgeCounts] = useState<NotiCountPayload>({
    transaction: 0,
    management: 0,
    system: 0,
    unseenNoti: 0,
  });

  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [dropdownVisible, setDropdownVisible] = useState(false);

  const [startRow, setStartRow] = useState(0);
  const [endRow, setEndRow] = useState(PAGE_SIZE);
  const [selected, setSelected] = useState<string[]>([]);

  const scrollRef = useRef<HTMLDivElement>(null);

  const fetchBadgeCount = async () => {
    if (!accountCode) return;
    const res = await handleGetListNotiCount({ accountCode });
    setTabBadgeCounts(res.payload as NotiCountPayload);
  };

  const fetchData = async (reset = false) => {
    if (!accountCode) return;

    reset ? setLoading(true) : setLoadingMore(true);

    const response = await handleGetListNoti({
      accountCode,
      type: activeTab,
      startRow: reset ? 0 : startRow,
      endRow: reset ? PAGE_SIZE : endRow,
    });

    const list = response?.payload?.data || [];

    const sortedList = [...list].sort((a, b) => (a.seen === b.seen ? 0 : a.seen ? 1 : -1));

    if (reset) {
      setItems(sortedList);
      setStartRow(0);
      setEndRow(PAGE_SIZE);
      setSelected([]);
    } else {
      setItems((prev) => [...prev, ...sortedList]);
    }

    setHasMore(list.length >= PAGE_SIZE);
    reset ? setLoading(false) : setLoadingMore(false);
  };

  const deleteSelectedNoti = async (ids: string[]) => {
    await handleDeleteNoti(ids);
    setItems((prev) => prev.filter((i) => !ids.includes(i.id)));
    setSelected([]);
    fetchBadgeCount();
  };

  useEffect(() => {
    if (dropdownVisible) fetchData(true);
  }, [dropdownVisible, activeTab]);

  useEffect(() => {
    fetchBadgeCount();
  }, [accountCode]);

  const dropdownContent = (
    <div style={{ width: 360, padding: 8 }}>
      <div className="flex justify-between mb-2">
        <b>{t("Common.ThongBao")}</b>
        <span style={{ fontSize: 12, opacity: 0.6 }}>
          {tabBadgeCounts.unseenNoti} {t("Common.ThongBaoChuaXem")}
        </span>
      </div>

      <Tabs
        size="small"
        activeKey={activeTab}
        onChange={(key) => setActiveTab(key as NotificationEnum)}
        items={Object.values(NotificationEnum).map((tab) => ({
          key: tab,
          label: (
            <span className="flex gap-1">
              {t(`Noti.${tab}`)}
              <Badge count={tabBadgeCounts[tab]} />
            </span>
          ),
        }))}
      />

      <div ref={scrollRef} style={{ maxHeight: 280, overflowY: "auto" }}>
        {loading ? (
          <div className="text-center p-4">
            <Spin />
          </div>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              style={{
                borderRadius: 6,
                padding: 8,
                marginBottom: 6,
                border: "1px solid var(--ant-color-border)",
                background: item.seen ? "var(--ant-color-bg-container)" : "var(--ant-color-fill-secondary)",
              }}
            >
              <div className="flex gap-2">
                {item.content?.payload?.type === "confirm-offer-order" ? <CheckCheck size={16} /> : <Checkbox checked={selected.includes(item.id)} onChange={() => setSelected((p) => (p.includes(item.id) ? p.filter((i) => i !== item.id) : [...p, item.id]))} />}

                <div className="flex-1">
                  <div style={{ fontWeight: item.seen ? 400 : 600 }}>
                    {t("Order.MaLenh")}: {item.content?.payload?.id}
                  </div>
                  <div style={{ fontSize: 12, opacity: 0.7 }}>{item.content?.msg}</div>
                </div>

                <Button type="text" danger size="small" icon={<Trash2 size={14} />} onClick={() => deleteSelectedNoti([item.id])} />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );

  return (
    <Dropdown open={dropdownVisible} onOpenChange={setDropdownVisible} popupRender={() => dropdownContent}>
      <Badge count={tabBadgeCounts.unseenNoti}>
        <Button type="text" icon={<Bell size={18} />} />
      </Badge>
    </Dropdown>
  );
}
