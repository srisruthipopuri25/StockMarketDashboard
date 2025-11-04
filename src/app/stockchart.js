"use client";
import React, { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import Chart from "chart.js/auto";
import { getStockData } from "./getstockdata";

const StockChart = () => {
    const [stockname, setstockname] = useState("Reliance");
    const [period, setperiod] = useState("6m");
    const [chartdata, setchartdata] = useState(null);
    const [loading, setloading] = useState(false);

    const fetchstockdata = async () => {
        setloading(true);
        const { date, prices, label } = await getStockData(stockname, period);
        setchartdata({
            labels: date,
            datasets: [
                {
                    label :  `${stockname} (${label})`,
                    data : prices,
                    borderColor : "rgba(75,192,192,1)",
                    fill: false,
                    tension: 0.3,
                    pointRadius: 2,
                }
            ]
        });
        setloading(false);
    };
                    
    useEffect(() => {
        fetchstockdata();
    }, [stockname, period]);
   return (
    <div className="p-6 max-w-2xl mx-auto bg-white rounded-2xl shadow">
      <h2 className="text-2xl font-semibold mb-4 text-center">📈 Stock Price Chart</h2>

      <div className="flex justify-center gap-4 mb-6">
        <input
          type="text"
          value={stockname}
          onChange={(e) => setstockname(e.target.value)}
          placeholder="Enter stock name"
          className="border px-3 py-2 rounded"
        />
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
        <p className="text-center">Loading chart ...</p>
      ) : (
        chartdata && <Line data={chartdata} />
      )}
    </div>
      );
    };
export default StockChart;