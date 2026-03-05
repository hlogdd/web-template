"use client";

import { useState } from "react";
import { Drawer, Button } from "antd";
import { SettingOutlined } from "@ant-design/icons";
import { useTranslation } from "react-i18next";
import { FontSizeSelector } from "./FontSizeSelector";
import { FullScreenSwitch } from "./FullScreenSwitch";
import { ThemeSwitch } from "./ThemeSwitch";
import { LanguageSelector } from "./LanguageSelector";

export default function SettingsDrawer() {
  const [open, setOpen] = useState(false);
  const { t } = useTranslation();

  return (
    <>
      <Button
        type="text"
        icon={<SettingOutlined className="text-lg" />}
        onClick={() => setOpen(true)}
        className="flex items-center justify-center"
      />

      <Drawer
        title={t("Common.CaiDat") || "Cài đặt"}
        placement="right"
        onClose={() => setOpen(false)}
        open={open}
        width={320}
      >
        <div className="flex flex-col gap-4">
          <div className="border-b pb-4">
            <h3 className="text-sm font-semibold mb-3 text-muted-foreground">
              {t("Common.GiaoDien") || "Giao diện"}
            </h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">{t("Common.CheDoSang") || "Chế độ tối"}</span>
                <ThemeSwitch />
              </div>
              <FontSizeSelector />
            </div>
          </div>

          <div className="border-b pb-4">
            <h3 className="text-sm font-semibold mb-3 text-muted-foreground">
              {t("Common.NgonNgu") || "Ngôn ngữ"}
            </h3>
            <LanguageSelector />
          </div>

          <div className="border-b pb-4">
            <h3 className="text-sm font-semibold mb-3 text-muted-foreground">
              {t("Common.ManHinh") || "Màn hình"}
            </h3>
            <div className="flex items-center justify-between">
              <span className="text-sm">{t("Common.ToanManHinh") || "Toàn màn hình"}</span>
              <FullScreenSwitch />
            </div>
          </div>
        </div>
      </Drawer>
    </>
  );
}
