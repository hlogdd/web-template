"use client";
import React, { useEffect, useState } from "react";
import Highcharts from "highcharts/highstock";
import HighchartsReact from "highcharts-react-official";

// Disable accessibility warning
if (typeof Highcharts === 'object') {
  Highcharts.setOptions({
    accessibility: {
      enabled: false
    }
  });
}

const INDICES = [
  { code: "VNINDEX", name: "VN-Index", ref: 1250 },
  { code: "VN30", name: "VN30", ref: 1450 },
  { code: "HNX", name: "HNX", ref: 235 },
  { code: "UPCOM", name: "UPCOM", ref: 85 },
  { code: "VN100", name: "VN100", ref: 980 },
];

// Mock intraday data generator
function generateIntradayData(baseValue: number, points: number = 240): [number, number][] {
  const data: [number, number][] = [];
  const startTime = new Date();
  startTime.setHours(9, 0, 0, 0); // 9:00 AM
  const interval = 60 * 1000; // 1 minute
  
  let currentValue = baseValue;
  
  for (let i = 0; i < points; i++) {
    const timestamp = startTime.getTime() + i * interval;
    
    // Random walk
    const change = (Math.random() - 0.5) * (baseValue * 0.003);
    currentValue = currentValue + change;
    
    data.push([timestamp, parseFloat(currentValue.toFixed(2))]);
  }
  
  return data;
}

type ChartData = {
  code: string;
  name: string;
  ref: number;
  value: number;
  change: number;
  percent: number;
  high: number;
  low: number;
  avg: number;
  totalValue: number; // Giá trị giao dịch
  totalVolume: number; // Khối lượng
  up: number;
  down: number;
  noChange: number;
  ceiling: number;
  floor: number;
  options: Highcharts.Options;
};

export default function MarketOverviewCardsHighcharts() {
  const [cards, setCards] = useState<ChartData[]>([]);

  useEffect(() => {
    let isMounted = true;

    function generateData() {
      const results = INDICES.map((idx) => {
        const ref = idx.ref;
        const data = generateIntradayData(ref, 240);

        // Calculate stats
        let high = 0;
        let low = Infinity;
        let sum = 0;
        
        data.forEach(([, value]) => {
          if (value > high) high = value;
          if (value < low) low = value;
          sum += value;
        });

        const avg = sum / data.length;
        const value = data[data.length - 1][1];
        const change = value - ref;
        const percent = (change / ref) * 100;

        // Ceiling and floor (±7% for VNINDEX, ±10% for others)
        const limit = idx.code === 'VNINDEX' ? 0.07 : 0.10;
        const ceiling = ref * (1 + limit);
        const floor = ref * (1 - limit);

        // Mock volume and value
        const totalVolume = Math.floor(Math.random() * 500000000) + 300000000;
        const totalValue = totalVolume * avg;

        // Mock market breadth
        const up = Math.floor(Math.random() * 200) + 150;
        const down = Math.floor(Math.random() * 150) + 80;
        const noChange = Math.floor(Math.random() * 50) + 30;

        const isUp = change >= 0;
        const lineColor = change > 0 ? '#00d084' : change < 0 ? '#ff3e5b' : '#ffc107';

        const options: Highcharts.Options = {
          accessibility: { enabled: false },
          chart: {
            height: 70,
            backgroundColor: "transparent",
            spacing: [2, 0, 2, 0],
            margin: [2, 0, 15, 0]
          },
          title: { text: undefined },
          credits: { enabled: false },
          legend: { enabled: false },
          rangeSelector: { enabled: false },
          navigator: { enabled: false },
          scrollbar: { enabled: false },
          
          xAxis: {
            type: "datetime",
            labels: {
              enabled: true,
              style: { color: "#888", fontSize: "7px" },
              format: "{value:%H:%M}",
              rotation: 0,
              y: 12
            },
            lineWidth: 0,
            tickLength: 0,
            gridLineWidth: 0,
            tickInterval: 90 * 60 * 1000 // 1.5 hours
          },
          
          yAxis: {
            labels: { 
              enabled: true,
              align: 'right',
              x: -2,
              style: { color: "#888", fontSize: "7px" }
            },
            gridLineWidth: 1,
            gridLineColor: 'rgba(128, 128, 128, 0.08)',
            title: { text: undefined },
            plotLines: [
              {
                value: ref,
                color: '#ffc107',
                dashStyle: 'Dash',
                width: 1,
                zIndex: 2
              }
            ]
          },
          
          tooltip: {
            enabled: true,
            backgroundColor: "rgba(0, 0, 0, 0.9)",
            style: { color: "#fff", fontSize: "9px" },
            borderWidth: 0,
            shadow: false,
            useHTML: true,
            padding: 4,
            formatter: function() {
              const point = this.point as any;
              const val = point.y;
              const chg = val - ref;
              const pct = (chg / ref) * 100;
              const color = chg > 0 ? '#00d084' : chg < 0 ? '#ff3e5b' : '#ffc107';
              
              return `
                <div style="padding: 2px 4px;">
                  <div style="font-weight: bold; color: ${color}; font-size: 10px;">${val.toFixed(2)}</div>
                  <div style="font-size: 8px; color: ${color};">
                    ${chg > 0 ? '+' : ''}${chg.toFixed(2)} (${chg > 0 ? '+' : ''}${pct.toFixed(2)}%)
                  </div>
                </div>
              `;
            }
          },
          
          plotOptions: {
            area: {
              threshold: ref,
              lineWidth: 1.5,
              marker: { 
                enabled: false,
                states: {
                  hover: {
                    enabled: true,
                    radius: 2
                  }
                }
              },
              states: {
                hover: {
                  lineWidth: 1.5
                }
              }
            }
          },
          
          series: [{
            type: "area",
            data: data,
            name: idx.name,
            color: lineColor,
            negativeColor: '#ff3e5b',
            fillColor: {
              linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
              stops: [
                [0, isUp ? 'rgba(0, 208, 132, 0.15)' : 'rgba(255, 62, 91, 0.15)'],
                [1, 'transparent']
              ]
            }
          }]
        };

        return {
          code: idx.code,
          name: idx.name,
          ref,
          value,
          change,
          percent,
          high,
          low,
          avg,
          totalValue,
          totalVolume,
          up,
          down,
          noChange,
          ceiling,
          floor,
          options,
        };
      });

      if (isMounted) setCards(results);
    }

    generateData();
    
    // Update every 3 seconds
    const interval = setInterval(generateData, 3000);
    
    return () => { 
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  const formatNumber = (num: number, decimals: number = 2) => {
    return num.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  const formatVolume = (num: number) => {
    if (num >= 1000000000) return (num / 1000000000).toFixed(2) + 'B';
    if (num >= 1000000) return (num / 1000000).toFixed(2) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(2) + 'K';
    return num.toString();
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-5 gap-2 p-3 bg-background">
      {cards.map((c) => {
        const isUp = c.change > 0;
        const isDown = c.change < 0;
        const valueColor = isUp ? 'text-green-500' : isDown ? 'text-red-500' : 'text-yellow-500';
        const bgColor = isUp ? 'bg-green-500/5' : isDown ? 'bg-red-500/5' : 'bg-yellow-500/5';
        
        return (
          <div key={c.code} className={`flex flex-col p-2 rounded-lg border ${bgColor} hover:shadow-lg transition-all`}>
            {/* Header - Compact */}
            <div className="flex items-start justify-between mb-1">
              <div>
                <div className="text-xs font-bold text-primary leading-tight">{c.code}</div>
                <div className="text-[9px] text-muted-foreground leading-tight">{c.name}</div>
              </div>
              <div className={`text-[10px] font-semibold ${valueColor} leading-tight`}>
                {isUp ? '▲' : isDown ? '▼' : '●'} {formatNumber(c.percent)}%
              </div>
            </div>

            {/* Price - Compact */}
            <div className={`text-xl font-bold ${valueColor} leading-tight mb-1`}>
              {formatNumber(c.value)}
            </div>

            {/* Chart - Reduced height */}
            <div className="h-[70px] -mx-2 mb-1">
              <HighchartsReact 
                highcharts={Highcharts} 
                options={c.options} 
                constructorType="stockChart"
              />
            </div>

            {/* Stats - 3 columns compact */}
            <div className="grid grid-cols-3 gap-x-1 gap-y-0.5 text-[9px] mb-1">
              <div className="flex flex-col">
                <span className="text-muted-foreground">TC</span>
                <span className="font-semibold text-yellow-500">{formatNumber(c.ref)}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-muted-foreground">Cao</span>
                <span className="font-semibold text-green-500">{formatNumber(c.high)}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-muted-foreground">Thấp</span>
                <span className="font-semibold text-red-500">{formatNumber(c.low)}</span>
              </div>
            </div>

            {/* Volume & Breadth - Single row */}
            <div className="flex items-center justify-between text-[9px] pt-1 border-t">
              <div className="flex flex-col">
                <span className="text-muted-foreground">KL: <span className="font-semibold text-foreground">{formatVolume(c.totalVolume)}</span></span>
              </div>
              <div className="flex gap-1.5">
                <span className="text-green-500 font-semibold">↑{c.up}</span>
                <span className="text-yellow-500 font-semibold">={c.noChange}</span>
                <span className="text-red-500 font-semibold">↓{c.down}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
