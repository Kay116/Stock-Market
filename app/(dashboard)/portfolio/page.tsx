import { TickerCards } from "@/components/TickerCards";
import { PortfolioValueCard } from "@/components/PortfolioValueCard";
import { StatisticsChart } from "@/components/StatisticsChart";
import { StockTable } from "@/components/StockTable";

export default function PortfolioPage() {
  return (
    <>
      <TickerCards />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <PortfolioValueCard />
        <StatisticsChart />
      </div>

      <StockTable />
    </>
  );
}
