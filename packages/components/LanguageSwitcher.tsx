"use client";

import { Dropdown, MenuProps, Tooltip } from "antd";
import { GlobalOutlined } from "@ant-design/icons";
import { useTranslation } from "react-i18next";
import i18n from "../locales/config";

export function LanguageSwitcher() {
  const { t, i18n: i18next } = useTranslation();

  const changeLanguage = (lang: string) => {
    i18next.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  };

  const currentLang = i18n.language || "vi";

  const items: MenuProps["items"] = [
    {
      key: "vi",
      label: `🇻🇳 ${t("Header.TiengViet")}`,
      onClick: () => changeLanguage("vi"),
    },
    {
      key: "en",
      label: `🇺🇸 ${t("Header.English")}`,
      onClick: () => changeLanguage("en"),
    },
  ];

  return (
    <Dropdown
      menu={{
        items,
        selectedKeys: [currentLang],
      }}
      placement="bottomRight"
      trigger={["click"]}
    >
      <Tooltip title={t("Header.ThayDoiNgonNgu")}>
        <GlobalOutlined className="text-lg cursor-pointer" />
      </Tooltip>
    </Dropdown>
  );
}
