import React, { useState, useEffect } from "react";
import { Line, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface TradingChartProps {
  symbol: string;
  timeframe: string;
  chartType: "line" | "candlestick" | "volume" | "rsi";
}

export default function TradingChart({
  symbol,
  timeframe,
  chartType,
}: TradingChartProps) {
  const [chartData, setChartData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  // Thêm state để kiểm tra xem có dữ liệu không
  const [hasData, setHasData] = useState(true);

  useEffect(() => {
    const fetchChartData = async () => {
      // 1. Reset trạng thái lỗi
      setHasData(true);
      try {
        setLoading(true);
        const response = await fetch(
          `/api/charts?symbol=${symbol}&timeframe=${timeframe}`
        );

        // Xử lý lỗi HTTP (ví dụ: 404, 500)
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        // 2. Kiểm tra dữ liệu cốt lõi (chartData.data)
        if (!data || !data.data || data.data.length === 0) {
          setChartData(null);
          setHasData(false); // Đánh dấu là không có dữ liệu
        } else {
          setChartData(data);
          setHasData(true);
        }
      } catch (error) {
        console.error("Failed to fetch chart data:", error);
        setChartData(null);
        setHasData(false); // Đánh dấu là không có dữ liệu do lỗi fetch
      } finally {
        setLoading(false);
      }
    };

    fetchChartData();
    const interval = setInterval(fetchChartData, 30000); // Update every 30s
    return () => clearInterval(interval);
  }, [symbol, timeframe]);

  // --- RENDERING TRƯỚC KHI TRUY CẬP DỮ LIỆU ---

  // Hiển thị Spinner khi đang tải
  if (loading) {
    return (
      <div className="h-64 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Hiển thị thông báo khi không có dữ liệu
  if (!chartData || !hasData) {
    return (
      <div className="h-64 flex items-center justify-center text-gray-500 dark:text-gray-400 border border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-4">
        ⚠️ Không có dữ liệu biểu đồ cho cặp và khung thời gian này.
      </div>
    );
  }

  // --- TRUY CẬP DỮ LIỆU AN TOÀN SAU KHI KIỂM TRA ---

  // Đảm bảo chartData.data tồn tại và là mảng
  const dataPoints = Array.isArray(chartData.data) ? chartData.data : [];

  // Xử lý trường hợp không có dataPoints (mặc dù đã kiểm tra ở trên, đây là lớp phòng thủ cuối cùng)
  if (dataPoints.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-gray-500 dark:text-gray-400 border border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-4">
        ⚠️ Dữ liệu biểu đồ không hợp lệ.
      </div>
    );
  }

  const labels = dataPoints.map((item: any) =>
    new Date(item.timestamp).toLocaleDateString()
  );

  const getChartConfig = () => {
    // Khai báo các biến an toàn cho chỉ báo
    const indicators = chartData.indicators || {};
    const sma20 = indicators.sma20 || [];
    const rsi = indicators.rsi || [];

    // ... (baseOptions giữ nguyên)
    const baseOptions = {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          grid: { color: "rgba(148, 163, 184, 0.1)" },
          ticks: { color: "rgb(148, 163, 184)" },
        },
        y: {
          grid: { color: "rgba(148, 163, 184, 0.1)" },
          ticks: { color: "rgb(148, 163, 184)" },
        },
      },
      plugins: {
        legend: {
          labels: { color: "rgb(148, 163, 184)" },
        },
      },
    };

    switch (chartType) {
      case "line":
        return {
          data: {
            labels,
            datasets: [
              {
                label: "Price",
                data: dataPoints.map((item: any) => item.close),
                borderColor: "rgb(59, 130, 246)",
                backgroundColor: "rgba(59, 130, 246, 0.1)",
                fill: true,
                tension: 0.2,
              },
              {
                label: "SMA 20",
                // Truy cập an toàn
                data: sma20,
                borderColor: "rgb(239, 68, 68)",
                backgroundColor: "transparent",
                borderWidth: 1,
              },
            ],
          },
          options: baseOptions,
        };

      case "volume":
        return {
          data: {
            labels,
            datasets: [
              {
                label: "Volume",
                data: dataPoints.map((item: any) => item.volume),
                backgroundColor: dataPoints.map((item: any) =>
                  item.close > item.open
                    ? "rgba(34, 197, 94, 0.7)"
                    : "rgba(239, 68, 68, 0.7)"
                ),
              },
            ],
          },
          options: baseOptions,
        };

      case "rsi":
        return {
          data: {
            // Cắt labels theo độ dài của RSI (truy cập an toàn)
            labels: labels.slice(-rsi.length),
            datasets: [
              {
                label: "RSI",
                // Truy cập an toàn
                data: rsi,
                borderColor: "rgb(168, 85, 247)",
                backgroundColor: "rgba(168, 85, 247, 0.1)",
                fill: true,
              },
            ],
          },
          options: {
            ...baseOptions,
            scales: {
              ...baseOptions.scales,
              y: {
                ...baseOptions.scales.y,
                min: 0,
                max: 100,
                ticks: {
                  ...baseOptions.scales.y.ticks,
                  callback: (value: any) => `${value}`,
                },
              },
            },
            plugins: {
              ...baseOptions.plugins,
              annotation: {
                annotations: {
                  overbought: {
                    type: "line",
                    yMin: 70,
                    yMax: 70,
                    borderColor: "rgba(239, 68, 68, 0.5)",
                    borderWidth: 1,
                  },
                  oversold: {
                    type: "line",
                    yMin: 30,
                    yMax: 30,
                    borderColor: "rgba(34, 197, 94, 0.5)",
                    borderWidth: 1,
                  },
                },
              },
            },
          },
        };

      default:
        return { data: { labels: [], datasets: [] }, options: baseOptions };
    }
  };

  const config = getChartConfig();

  return (
    <div className="h-64">
      {chartType === "volume" ? (
        <Bar data={config.data} options={config.options} />
      ) : (
        <Line data={config.data} options={config.options} />
      )}
    </div>
  );
}
