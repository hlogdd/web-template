"use client";

import { useState } from "react";
import { Drawer, Radio, Space } from "antd";
import { ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import { FontSize, setFontSize } from "../store/layoutSlice";

export function FontSizeSelector() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const fontSize = useSelector((state: RootState) => state.layout.fontSize);
  const [open, setOpen] = useState(false);

  const fontSizeOptions = [
    { value: "small", label: t("Header.Nho") || "Nhỏ" },
    { value: "medium", label: t("Header.TrungBinh") || "Trung bình" },
    { value: "large", label: t("Header.Lon") || "Lớn" },
  ];

  const handleChange = (value: FontSize) => {
    dispatch(setFontSize(value));
  };

  const getCurrentLabel = () => {
    const current = fontSizeOptions.find(opt => opt.value === fontSize);
    return current?.label || fontSizeOptions[1].label;
  };

  return (
    <>
      <div
        className="flex items-center justify-between cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 p-2 rounded -mx-2"
        onClick={() => setOpen(true)}
      >
        <span className="text-sm">{t("Common.CoChu") || "Cỡ chữ"}</span>
        <div className="flex items-center gap-2 text-muted-foreground">
          <span className="text-xs">{getCurrentLabel()}</span>
          <ChevronRight className="h-4 w-4" />
        </div>
      </div>

      <Drawer
        title={t("Common.CoChu") || "Cỡ chữ"}
        placement="right"
        onClose={() => setOpen(false)}
        open={open}
        width={320}
      >
        <Radio.Group
          value={fontSize}
          onChange={(e) => handleChange(e.target.value)}
          className="w-full"
        >
          <Space direction="vertical" className="w-full">
            {fontSizeOptions.map((option) => (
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
