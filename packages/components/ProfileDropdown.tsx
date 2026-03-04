"use client";

import { Avatar, Dropdown, MenuProps, Typography } from "antd";
import {
  UserOutlined,
  LockOutlined,
  KeyOutlined,
  LogoutOutlined,
  PhoneOutlined,
  IdcardOutlined,
} from "@ant-design/icons";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { UserInfo } from "../store/layoutSlice";

export function ProfileDropdown() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const router = useRouter();

  const [canChangePin, setCanChangePin] = useState(false);
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem("userInfo");
    if (raw) {
      try {
        const u = JSON.parse(raw);
        const type = u.accountType || u.type || u.role || "";
        const admin = ["mxv-admin", "admin", "quản trị", "account"];
        const delivery = ["delivery-account", "delivery", "giao nhận", "receiving-account", "receiving", "nhận hàng"];
        setCanChangePin(admin.includes(type) || delivery.includes(type));
      } catch {}
    }
  }, []);

  const items: MenuProps["items"] = [
    {
      key: "profile",
      label: (
        <div className="text-center py-2">
          <Avatar size={56} icon={<UserOutlined />} />
          <Typography.Text strong className="block mt-2">
            {userInfo?.username || "MXV"}
          </Typography.Text>
          <Typography.Text type="secondary" className="text-xs">
            {userInfo?.email || "-"}
          </Typography.Text>
        </div>
      ),
      disabled: true,
    },
    { type: "divider" },
    {
      key: "username",
      icon: <IdcardOutlined />,
      label: userInfo?.username || "-",
      disabled: true,
    },
    { type: "divider" },
    {
      key: "change-pass",
      icon: <LockOutlined />,
      label: "Đổi mật khẩu",
    },
    ...(canChangePin
      ? [
          {
            key: "change-pin",
            icon: <KeyOutlined />,
            label: "Đổi mã PIN",
          },
        ]
      : []),
    { type: "divider" },
    {
      key: "logout",
      icon: <LogoutOutlined />,
      danger: true,
      label: t("Header.DangXuat"),
      onClick: () => {
        localStorage.clear();
        router.push("/login");
      },
    },
  ];

  return (
    <Dropdown menu={{ items }} placement="bottomRight" trigger={["click"]}>
      <Avatar className="cursor-pointer" icon={<UserOutlined />} />
    </Dropdown>
  );
}
