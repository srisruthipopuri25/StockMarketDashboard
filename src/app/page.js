import React from "react";
import StockChart from "./stockchart"

export default function Page() {
    return (
        <main className="min-h-screen bg-gray-100 flex items-center justify-center">
            <StockChart />
        </main>
    );
}