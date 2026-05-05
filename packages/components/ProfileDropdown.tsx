"use client";

import { Avatar, Dropdown, MenuProps, Typography } from "antd";
import {
  LockOutlined,
  KeyOutlined,
  LogoutOutlined,
  IdcardOutlined,
} from "@ant-design/icons";
import { useAuth } from "../hooks/useAuth";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { openModalChangePass, openModalChangePin } from "../store/layoutSlice";
import { useState, useEffect } from "react";
import { User, User2 } from "lucide-react";

export function ProfileDropdown() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { user, logout } = useAuth();
  const [canChangePin, setCanChangePin] = useState(false);

  useEffect(() => {
    if (user) {
      const type = user.accountType || user.role || "";
      const admin = ["mxv-admin", "admin", "quản trị", "account"];
      const delivery = ["delivery-account", "delivery", "giao nhận", "receiving-account", "receiving", "nhận hàng"];
      setCanChangePin(admin.includes(type.toLowerCase()) || delivery.includes(type.toLowerCase()));
    }
  }, [user]);

  const items: MenuProps["items"] = [
    {
      key: "profile",
      label: (
        <div className="text-center py-2">
          <Avatar size={56} icon={<User />} src={user?.avatar} />
          <Typography.Text strong className="block mt-2">
            {user?.username || user?.fullName || "User"}
          </Typography.Text>
          <Typography.Text type="secondary" className="text-xs">
            {user?.email || "-"}
          </Typography.Text>
        </div>
      ),
      disabled: true,
    },
    { type: "divider" },
    {
      key: "username",
      icon: <IdcardOutlined />,
      label: user?.username || "-",
      disabled: true,
    },
    { type: "divider" },
    {
      key: "change-pass",
      icon: <LockOutlined />,
      label: t("Auth.DoiMatKhau"),
      onClick: () => dispatch(openModalChangePass({})),
    },
    ...(canChangePin
      ? [
          {
            key: "change-pin",
            icon: <KeyOutlined />,
            label: t("Auth.DoiMaPIN"),
            onClick: () => dispatch(openModalChangePin({})),
          },
        ]
      : []),
    { type: "divider" },
    {
      key: "logout",
      icon: <LogoutOutlined />,
      danger: true,
      label: t("Auth.DangXuat"),
      onClick: logout,
    },
  ];

  return (
    <Dropdown menu={{ items }} placement="bottomRight" trigger={["click"]}>
      <Avatar 
        className="cursor-pointer" 
        icon={<User2 />} 
        src={user?.avatar}
      />
    </Dropdown>
  );
}
