"use client";
import { useState } from "react";

export default function Home() {
  const [leads, setLeads] = useState(1000);
  const [conversionRate, setConversionRate] = useState(10);
  const [revenuePerSale, setRevenuePerSale] = useState(2000);
  const [costBefore, setCostBefore] = useState(50000);
  const [costAfter, setCostAfter] = useState(30000);
  const [roi, setRoi] = useState<number | null>(null);

  const calculateROI = () => {
    const sales = (leads * conversionRate) / 100;
    const revenue = sales * revenuePerSale;
    const savings = costBefore - costAfter;

    const roiValue =
      ((revenue + savings) / costAfter) * 100;

    setRoi(Math.round(roiValue));
  };

  return (
    <div style={{ padding: 40, fontFamily: "Arial" }}>
      <h1>MyOperator ROI Calculator</h1>

      <div>
        <p>Monthly Leads</p>
        <input
          type="number"
          value={leads}
          onChange={(e) =>
            setLeads(Number(e.target.value))
          }
        />

        <p>Conversion Rate (%)</p>
        <input
          type="number"
          value={conversionRate}
          onChange={(e) =>
            setConversionRate(Number(e.target.value))
          }
        />

        <p>Revenue per Sale (₹)</p>
        <input
          type="number"
          value={revenuePerSale}
          onChange={(e) =>
            setRevenuePerSale(
              Number(e.target.value)
            )
          }
        />

        <p>Agent Cost Before (₹)</p>
        <input
          type="number"
          value={costBefore}
          onChange={(e) =>
            setCostBefore(Number(e.target.value))
          }
        />

        <p>Agent Cost After (₹)</p>
        <input
          type="number"
          value={costAfter}
          onChange={(e) =>
            setCostAfter(Number(e.target.value))
          }
        />

        <br />
        <br />

        <button onClick={calculateROI}>
          Calculate ROI
        </button>

        {roi !== null && (
          <h2>ROI: {roi}%</h2>
        )}
      </div>
    </div>
  );
}