"use client";

import Link from "next/link";
import AccountSelect from "./AccountSelect ";
import NotificationDropdown from "./NotificationDropdown";
import { ProfileDropdown } from "./ProfileDropdown";
import SettingsDrawer from "./SettingsDrawer";
import Image from "next/image";

export default function Header() {
  return (
    <header className="h-14 flex items-center justify-between px-6 bg-card border-b">
      {/* Logo */}
      <div className="">
        <Link href="/" className="flex items-center gap-1.5">
          <Image src="/mxv_logo.png" alt="Logo" width={56} height={56} className="object-cover" />
        </Link>
      </div>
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
