"use client";

import AccountSelect from "./AccountSelect ";
import NotificationDropdown from "./NotificationDropdown";
import { ProfileDropdown } from "./ProfileDropdown";
import SettingsDrawer from "./SettingsDrawer";

export default function Header() {
  return (
    <header className="h-14 flex items-center justify-between px-6 bg-card border-b">
      <div className="text-lg font-bold text-primary">⚡ WebTemplate</div>

      <div className="flex items-center gap-3">
        {/* Account Select */}
        <AccountSelect accountList={[]} />

        {/* Notifications */}
        <NotificationDropdown />

        {/* Settings Drawer */}
        <SettingsDrawer />

        {/* Profile */}
        <ProfileDropdown />
      </div>
    </header>
  );
}
