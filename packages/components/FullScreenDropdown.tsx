"use client";

import { useState } from "react";
import { Maximize, Minimize } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "antd";

export function FullScreenDropdown() {
  const { t } = useTranslation();
  const [isFullScreen, setIsFullScreen] = useState(false);

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      // Bật fullscreen
      document.documentElement.requestFullscreen().catch((err) => {
        console.error("Error attempting to enable fullscreen:", err);
      });
      setIsFullScreen(true);
    } else {
      // Thoát fullscreen
      document.exitFullscreen();
      setIsFullScreen(false);
    }
  };

  // Bắt sự kiện khi người dùng bấm F11 hoặc ESC để thoát fullscreen
  // để đồng bộ lại state
  if (typeof window !== "undefined") {
    document.onfullscreenchange = () => {
      setIsFullScreen(!!document.fullscreenElement);
    };
  }

  return (
    <Button
      onClick={toggleFullScreen}
      title={isFullScreen ? t("Header.ThoatToanManHinh") : t("Header.ToanManHinh")}
    >
      {isFullScreen ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
    </Button>
  );
}
