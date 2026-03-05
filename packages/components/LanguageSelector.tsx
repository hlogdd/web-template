"use client";

import { useState } from "react";
import { Drawer, Radio, Space } from "antd";
import { ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import i18n from "../locales/config";

export function LanguageSelector() {
  const { t, i18n: i18next } = useTranslation();
  const [open, setOpen] = useState(false);

  const currentLang = i18n.language || "vi";

  const languageOptions = [
    { value: "vi", label: "🇻🇳 Tiếng Việt", key: "Header.TiengViet" },
    { value: "en", label: "🇺🇸 English", key: "Header.English" },
  ];

  const changeLanguage = (lang: string) => {
    i18next.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  };

  const getCurrentLabel = () => {
    const current = languageOptions.find(opt => opt.value === currentLang);
    return current?.label || languageOptions[0].label;
  };

  return (
    <>
      <div
        className="flex items-center justify-between cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 p-2 rounded -mx-2"
        onClick={() => setOpen(true)}
      >
        <span className="text-sm">{t("Common.ChonNgonNgu") || "Chọn ngôn ngữ"}</span>
        <div className="flex items-center gap-2 text-muted-foreground">
          <span className="text-xs">{getCurrentLabel()}</span>
          <ChevronRight className="h-4 w-4" />
        </div>
      </div>

      <Drawer
        title={t("Common.NgonNgu") || "Ngôn ngữ"}
        placement="right"
        onClose={() => setOpen(false)}
        open={open}
        width={320}
      >
        <Radio.Group
          value={currentLang}
          onChange={(e) => changeLanguage(e.target.value)}
          className="w-full"
        >
          <Space direction="vertical" className="w-full">
            {languageOptions.map((option) => (
              <Radio key={option.value} value={option.value} className="w-full p-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded">
                {option.label}
              </Radio>
            ))}
          </Space>
        </Radio.Group>
      </Drawer>
    </>
  );
}
