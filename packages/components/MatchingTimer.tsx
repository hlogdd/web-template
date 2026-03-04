import React, { useEffect, useState, useCallback } from "react";
import { Progress } from "antd";
import { getMatchingTime } from "@/services/notification";
import { t } from "i18next";

export default function MatchingTimer() {
  const [matchingTime, setMatchingTime] = useState<number | null>(null);
  const [countdown, setCountdown] = useState<number>(0);
  const [countdownEndTime, setCountdownEndTime] = useState<number | null>(null);

  const fetchMatchingTime = useCallback(async () => {
    try {
      const res = await getMatchingTime();
      const { next, term } = res?.payload || {};

      setMatchingTime(term ?? null);

      if (next && next > Date.now()) {
        const remainingSeconds = Math.max(
          0,
          Math.round((next - Date.now()) / 1000)
        );

        setCountdown(remainingSeconds);
        setCountdownEndTime(next);
      } else {
        setCountdown(0);
        setCountdownEndTime(null);
      }
    } catch (error) {
      setMatchingTime(null);
    }
  }, []);

  useEffect(() => {
    fetchMatchingTime();
  }, [fetchMatchingTime]);

  useEffect(() => {
    if (!countdownEndTime) return;

    const interval = setInterval(() => {
      const remaining = Math.max(
        0,
        Math.round((countdownEndTime - Date.now()) / 1000)
      );

      setCountdown(remaining);

      if (remaining === 0) {
        clearInterval(interval);
        setCountdownEndTime(null);
        fetchMatchingTime();
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [countdownEndTime, fetchMatchingTime]);

  const formatTime = (sec: number): string => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return `${h > 0 ? h + ":" : ""}${m > 0 ? m + ":" : ""}${s}s`;
  };

  if (!countdown || countdown <= 0 || !matchingTime) return null;

  return (
    <div className="flex items-center gap-2 text-gray-500 dark:text-foreground absolute right-0">
      <div className="font-medium">
         {t("PriceBoard.ThoiGianKhopLenh")}:{" "}
        <span className="text-red-600 font-bold">{formatTime(countdown)}</span>
      </div>

      <div className="min-w-[120px]">
        <Progress
          percent={Math.round((countdown / matchingTime) * 100)}
          strokeColor="red"
          showInfo={false}
          size="small"
          className="countdown-progress rounded"
        />
      </div>
    </div>
  );
}