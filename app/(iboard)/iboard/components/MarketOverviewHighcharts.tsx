"use client";
import React, { useEffect, useState } from "react";
import Highcharts from "highcharts/highstock";
import HighchartsReact from "highcharts-react-official";

const INDICES = [
  { code: "VNINDEX", name: "VN-Index", url: "https://demo-live-data.highcharts.com/aapl-c.json" },
  { code: "VN30", name: "VN30", url: "https://demo-live-data.highcharts.com/aapl-c.json" },
  { code: "HNX", name: "HNX-Index", url: "https://demo-live-data.highcharts.com/aapl-c.json" },
  { code: "UPCOM", name: "UPCOM", url: "https://demo-live-data.highcharts.com/aapl-c.json" },
];

type ChartData = {
  code: string;
  name: string;
  value: number;
  change: number;
  percent: number;
  min: number;
  max: number;
  volume: number;
  up: number;
  down: number;
  flat: number;
  options: Highcharts.Options;
};

export default function MarketOverviewCardsHighcharts() {
  const [cards, setCards] = useState<ChartData[]>([]);

  useEffect(() => {
    let isMounted = true;

    async function fetchData() {
      const results = await Promise.all(
        INDICES.map(async (idx) => {
          const data: [number, number][] = await fetch(idx.url).then((r) => r.json());

          // Tính min/max trong 1 phiên (hoặc 3 tháng trước)
          let minRate: number | null = null;
          let maxRate: number | null = null;
          let lastValue = 0;

          for (let i = 0; i < data.length; i++) {
            const rate = data[i][1];
            if (maxRate === null || rate > maxRate) maxRate = rate;
            if (minRate === null || rate < minRate) minRate = rate;
          }

          lastValue = data[data.length - 1][1];
          const change = lastValue - data[0][1];
          const percent = (change / data[0][1]) * 100;

          // Fake volume và up/down/flat
          const volume = Math.floor(Math.random() * 1_000_000_000);
          const up = Math.floor(Math.random() * 300);
          const down = Math.floor(Math.random() * 100);
          const flat = Math.floor(Math.random() * 50);

          const options: Highcharts.Options = {
            chart: { height: 50, backgroundColor: "transparent" },
            title: { text: undefined },
            credits: { enabled: false },
            legend: { enabled: false },
            rangeSelector: { enabled: false },
            xAxis: {
              type: "datetime",
              labels: { format: "{value:%H:%M}", style: { color: "#888", fontSize: "10px" } },
              tickInterval: 60 * 60 * 1000, // 1h một tick
              lineColor: "#ccc",
            },
            yAxis: {
              visible: false,
              plotLines: [
                ...(minRate !== null ? [{
                  value: minRate,
                  color: "green",
                  dashStyle: "ShortDash" as Highcharts.DashStyleValue,
                  width: 1
                }] : []),
                ...(maxRate !== null ? [{
                  value: maxRate,
                  color: "red",
                  dashStyle: "ShortDash" as Highcharts.DashStyleValue,
                  width: 1
                }] : []),
              ]
            },
            series: [
              {
                type: "area",
                data,
                name: idx.name,
                tooltip: { valueDecimals: 2 },
                color: change >= 0 ? "#22c55e" : "#ef4444",
                fillColor: {
                  linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
                  stops: [
                    [0, change >= 0 ? "#22c55e33" : "#ef444433"],
                    [1, "transparent"],
                  ],
                },
              },
            ],
          };

          return {
            code: idx.code,
            name: idx.name,
            value: lastValue,
            change,
            percent,
            min: minRate!,
            max: maxRate!,
            volume,
            up,
            down,
            flat,
            options,
          };
        })
      );

      if (isMounted) setCards(results);
    }

    fetchData();
    return () => { isMounted = false; };
  }, []);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-2">
      {cards.map((c) => {
        const isUp = c.change >= 0;
        return (
          <div key={c.code} className="flex flex-col ">
            <div className="flex justify-between items-center">
              <div>
                <div className="text-xs text-slate-400">{c.name}</div>
                <div className="text-lg font-semibold text-white">{c.value.toFixed(2)}</div>
              </div>
              <div className={`text-right text-sm ${isUp ? "text-green-400" : "text-red-400"}`}>
                <div>{isUp ? "+" : ""}{c.change.toFixed(2)}</div>
                <div className="text-xs">{isUp ? "+" : ""}{c.percent.toFixed(2)}%</div>
              </div>
            </div>

            <div className="mt-2 h-16">
              <HighchartsReact highcharts={Highcharts} options={c.options} />
            </div>

            <div className="mt-1 text-xs text-slate-400">
              <div>Khối lượng: {c.volume.toLocaleString()} CP</div>
              <div className="flex space-x-2">
                <div className="text-green-500">↑ {c.up}</div>
                <div className="text-gray-500">→ {c.flat}</div>
                <div className="text-red-500">↓ {c.down}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
