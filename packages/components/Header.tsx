"use client";

import { Avatar, Dropdown, Space, Tooltip } from "antd";
import type { MenuProps } from "antd";
import { UserOutlined, LogoutOutlined, SettingOutlined, GlobalOutlined, BulbOutlined } from "@ant-design/icons";
import { useContext } from "react";
import { ThemeContext } from "@/packages/core/Providers/ThemeProvider";
import AccountSelect from "./AccountSelect ";
import NotificationDropdown from "./NotificationDropdown";
import { FontSizeDropdown } from "./FontSizeDropdown";
import { FullScreenDropdown } from "./FullScreenDropdown";
import { LightDark } from "./LightDark";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ProfileDropdown } from "./ProfileDropdown";

export default function Header() {
  return (
    <header className="h-14 flex items-center justify-between px-6 bg-card border-b">
      <div className="text-lg font-bold text-primary">⚡ WebTemplate</div>

      <div className="flex items-center gap-3">
          {/* Account Select */}
          <AccountSelect accountList={[]} />

          {/* Các dropdown phụ */}
          <NotificationDropdown />
          <FontSizeDropdown />
          <FullScreenDropdown />
          <LightDark />
          <LanguageSwitcher />
          <ProfileDropdown />
        </div>
    </header>
  );
}
