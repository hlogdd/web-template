"use client";

import { Dropdown, MenuProps, Tooltip } from "antd";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import { FontSize, setFontSize } from "../store/layoutSlice";
import { Text } from "lucide-react";

export function FontSizeDropdown() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const fontSize = useSelector((state: RootState) => state.layout.fontSize);

  const items: MenuProps["items"] = [
    {
      key: "small",
      label: t("Header.Nho"),
      onClick: () => dispatch(setFontSize("small")),
    },
    {
      key: "medium",
      label: t("Header.TrungBinh"),
      onClick: () => dispatch(setFontSize("medium")),
    },
    {
      key: "large",
      label: t("Header.Lon"),
      onClick: () => dispatch(setFontSize("large")),
    },
  ];

  return (
    <Dropdown
      menu={{
        items,
        selectedKeys: [fontSize],
      }}
      placement="bottomRight"
      trigger={["click"]}
    >
      <Tooltip title={t("Header.ThayDoiCoChu")}>
        <Text className="text-lg cursor-pointer" />
      </Tooltip>
    </Dropdown>
  );
}
