"use client";

import { useState, useEffect } from "react";
import { Switch } from "antd";

export function FullScreenSwitch() {
  const [isFullScreen, setIsFullScreen] = useState(false);

  useEffect(() => {
    const handleFullScreenChange = () => {
      setIsFullScreen(!!document.fullscreenElement);
    };

    document.addEventListener("fullscreenchange", handleFullScreenChange);
    
    return () => {
      document.removeEventListener("fullscreenchange", handleFullScreenChange);
    };
  }, []);

  const toggleFullScreen = (checked: boolean) => {
    if (checked) {
      // Bật fullscreen
      document.documentElement.requestFullscreen().catch((err) => {
        console.error("Error attempting to enable fullscreen:", err);
      });
    } else {
      // Thoát fullscreen
      if (document.fullscreenElement) {
        document.exitFullscreen();
      }
    }
  };

  return (
    <Switch
      checked={isFullScreen}
      onChange={toggleFullScreen}
    />
  );
}
