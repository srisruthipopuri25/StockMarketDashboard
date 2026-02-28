import axios from "axios";

const API_KEY = "sk-live-lH8o6tTk4WiWm2Wqdi3HfnsNsd1SdlCoW1d601bD";

export const getHistoricalStockData = async (stockName, period) => {
  try {
    const response = await axios.get(
      "https://stock.indianapi.in/historical_data",
      {
        params: {
          stock_name: stockName.trim(),
          period: period,
          filter: "price",
        },
        headers: {
          "x-api-key": API_KEY,
        },
      }
    );

    const dataset = response.data.datasets?.[0];

    if (!dataset || !dataset.values) {
      throw new Error("Invalid historical response");
    }

    const dates = dataset.values.map((item) => item[0]);
    const prices = dataset.values.map((item) =>
      parseFloat(item[1])
    );

    return {
      date: dates,
      prices: prices,
      label: dataset.label || "Price",
    };
  } catch (error) {
    console.error(
      "Historical fetch error:",
      error.response?.data || error
    );
    throw error;
  }
};