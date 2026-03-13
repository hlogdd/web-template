import React, { useEffect, useState } from "react";
import { Modal } from "antd";
import Highcharts from "highcharts/highstock";
import HighchartsReact from "highcharts-react-official";

// Helper to generate mock intraday data for a specific stock
function generateIntradayData(baseValue: number, points: number = 240): [number, number][] {
  const data: [number, number][] = [];
  const startTime = new Date();
  startTime.setHours(9, 0, 0, 0); // 9:00 AM
  const interval = 60 * 1000; // 1 minute
  let currentValue = baseValue;
  for (let i = 0; i < points; i++) {
    const timestamp = startTime.getTime() + i * interval;
    const change = (Math.random() - 0.5) * (baseValue * 0.005);
    currentValue = currentValue + change;
    data.push([timestamp, parseFloat(currentValue.toFixed(2))]);
  }
  return data;
}

// Helper to generate mock depth data (bids and asks)
function generateDepthData(currentPrice: number) {
  const bids = [];
  const asks = [];
  
  let bidVolAcc = 0;
  for (let i = 10; i >= 1; i--) {
    const price = currentPrice - i * 10;
    const vol = Math.floor(Math.random() * 50000);
    bidVolAcc += vol;
    bids.push([price, bidVolAcc]);
  }

  let askVolAcc = 0;
  for (let i = 1; i <= 10; i++) {
    const price = currentPrice + i * 10;
    const vol = Math.floor(Math.random() * 50000);
    askVolAcc += vol;
    asks.push([price, askVolAcc]);
  }

  return { bids, asks };
}

interface StockDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  stockData: any;
}

export default function StockDetailModal({ isOpen, onClose, stockData }: StockDetailModalProps) {
  const [marketChartOptions, setMarketChartOptions] = useState<Highcharts.Options>({});
  const [depthChartOptions, setDepthChartOptions] = useState<Highcharts.Options>({});

  useEffect(() => {
    if (!isOpen || !stockData) return;

    const refPrice = stockData.tc || 50000;
    const intraday = generateIntradayData(refPrice, 240);
    const { bids, asks } = generateDepthData(refPrice);

    // Intraday Line Chart Options
    setMarketChartOptions({
      chart: {
        height: 300,
        backgroundColor: "transparent",
        style: { fontFamily: "Roboto" }
      },
      title: { text: "Biểu đồ trong ngày", style: { fontSize: "14px", fontWeight: "bold" } },
      credits: { enabled: false },
      legend: { enabled: false },
      xAxis: {
        type: "datetime",
        labels: { style: { color: "#888" }, format: "{value:%H:%M}" },
        gridLineWidth: 1,
        gridLineColor: "rgba(128,128,128,0.1)",
      },
      yAxis: {
        title: { text: "Giá (VND)" },
        labels: { style: { color: "#888" } },
        gridLineColor: "rgba(128,128,128,0.1)",
        plotLines: [
          { value: refPrice, color: "#eab308", dashStyle: "Dash", width: 1, zIndex: 4, label: { text: "TC", style: { color: "#eab308" } } }
        ]
      },
      tooltip: {
        xDateFormat: "%H:%M",
        valueDecimals: 0,
        shared: true,
      },
      series: [{
        type: "area",
        name: "Giá",
        data: intraday,
        color: "#3b82f6",
        fillColor: {
          linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
          stops: [
            [0, "rgba(59, 130, 246, 0.3)"],
            [1, "rgba(59, 130, 246, 0)"]
          ]
        }
      }]
    });

    // Market Depth Chart Options
    setDepthChartOptions({
      chart: {
        type: "area",
        height: 300,
        backgroundColor: "transparent",
        style: { fontFamily: "Roboto" }
      },
      title: { text: "Biểu đồ độ sâu (Market Depth)", style: { fontSize: "14px", fontWeight: "bold" } },
      credits: { enabled: false },
      xAxis: {
        title: { text: "Giá" },
        labels: { style: { color: "#888" } },
        gridLineColor: "rgba(128,128,128,0.1)",
      },
      yAxis: {
        title: { text: "Khối lượng tích lũy" },
        labels: { style: { color: "#888" } },
        gridLineColor: "rgba(128,128,128,0.1)",
      },
      tooltip: {
        shared: true,
        headerFormat: "<b>Giá: {point.key}</b><br/>",
        pointFormat: "{series.name}: {point.y}"
      },
      plotOptions: {
        area: {
          marker: { enabled: false },
          step: "center"
        }
      },
      series: [
        {
          type: "area",
          name: "Mua (Bid)",
          data: bids,
          color: "#22c55e",
          fillOpacity: 0.3
        },
        {
          type: "area",
          name: "Bán (Ask)",
          data: asks,
          color: "#ef4444",
          fillOpacity: 0.3
        }
      ]
    });

  }, [isOpen, stockData]);

  if (!stockData) return null;

  return (
    <Modal
      title={
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-primary">{stockData.code}</span>
          <span className="text-sm font-normal text-muted-foreground">- Chi tiết thanh khoản</span>
        </div>
      }
      open={isOpen}
      onCancel={onClose}
      footer={null}
      width={900}
      centered
      destroyOnClose
      classNames={{
        body: "bg-card text-foreground",
        header: "bg-card border-b pb-3 mb-4",
      }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border rounded-lg p-2 bg-background/50">
          <HighchartsReact highcharts={Highcharts} options={marketChartOptions} constructorType="stockChart" />
        </div>
        <div className="border rounded-lg p-2 bg-background/50">
          <HighchartsReact highcharts={Highcharts} options={depthChartOptions} />
        </div>
      </div>
    </Modal>
  );
}
