import axios from "axios";
export const getStockData = async (stockName, period) => {
    var dummy = "sk-live-lH8o6tTk4WiWm2Wqdi3HfnsNsd1SdlCoW1d601bD"
    try {
        const response = await axios.get("https://stock.indianapi.in/historical_data", {
            params: {
                stock_name: stockName,
                period: period,
                filter: "price"
            },
                headers: {
                "x-api-key": dummy, 
            },
        });
        console.log("API Response:", response.data);
        const dataset = response.data.datasets?.[0];
        if(!dataset || !dataset.values){
            throw new Error("Invalid API response format");
        }
        const date = dataset.values.map((item) => item[0]);
        const prices = dataset.values.map((item) => parseFloat(item[1]));
        return{date, prices, label : dataset.label || "Price"};
    } catch(error){
        console.error("Error fetching stock data:", error);
        throw error;
    }
};
