"use client";

import React, { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import Chart from "chart.js/auto";
import { getHistoricalStockData } from "./getstockdata";

const API_KEY = "sk-live-lH8o6tTk4WiWm2Wqdi3HfnsNsd1SdlCoW1d601bD";

const StockChart = () => {
  const [stockname, setstockname] = useState("");
  const [period, setperiod] = useState("1m");
  const [chartdata, setchartdata] = useState(null);
  const [loading, setloading] = useState(false);
  const [trendingStocks, setTrendingStocks] = useState([]);

  const fetchTrendingStocks = async () => {
    try {
      const res = await fetch(
        "https://stock.indianapi.in/trending",
        {
          headers: {
            "x-api-key": API_KEY,
          },
        }
      );

      const data = await res.json();

      const names =
        data.trending_stocks?.top_gainers?.map(
          (item) => item.company_name
        ) || [];

      setTrendingStocks(names);

      if (names.length > 0) {
        setstockname(names[0]);
      }
    } catch (err) {
      console.error("Error fetching trending stocks:", err);
    }
  };

  const fetchstockdata = async () => {
    if (!stockname) return;

    setloading(true);

    try {
      const { date, prices, label } =
        await getHistoricalStockData(stockname, period);

      setchartdata({
        labels: date,
        datasets: [
          {
            label: `${stockname} (${label})`,
            data: prices,
            borderColor: "rgba(75,192,192,1)",
            fill: false,
            tension: 0.3,
            pointRadius: 1,
          },
        ],
      });
    } catch (err) {
      console.error(err);
    }

    setloading(false);
  };

  useEffect(() => {
    fetchTrendingStocks();
  }, []);

  useEffect(() => {
    if (stockname) {
      fetchstockdata();
    }
  }, [stockname, period]);

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white rounded-2xl shadow">
      <h2 className="text-2xl font-semibold mb-6 text-center">
         Stock Price Chart
      </h2>

      <div className="flex justify-center gap-4 mb-6">
        <select
          value={stockname}
          onChange={(e) => setstockname(e.target.value)}
          className="border px-3 py-2 rounded"
        >
          {trendingStocks.map((stock, index) => (
            <option key={index} value={stock}>
              {stock}
            </option>
          ))}
        </select>

        <select
          value={period}
          onChange={(e) => setperiod(e.target.value)}
          className="border px-3 py-2 rounded"
        >
          <option value="1m">1 Month</option>
          <option value="6m">6 Months</option>
          <option value="1yr">1 Year</option>
          <option value="3yr">3 Years</option>
          <option value="5yr">5 Years</option>
          <option value="10yr">10 Years</option>
          <option value="max">Max</option>
        </select>
      </div>

      {loading ? (
        <p className="text-center">Loading chart...</p>
      ) : (
        chartdata && <Line data={chartdata} />
      )}
    </div>
  );
};

export default StockChart;