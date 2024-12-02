import React from 'react';
import { BarChart, CartesianGrid, XAxis, Bar, Tooltip } from 'recharts';
import {
    ChartContainer,
    ChartTooltipContent,
  } from "@/components/ui/chart";
import { ChartLegend, ChartLegendContent } from "@/components/ui/chart";

interface RenderPriceDataProps {
  currentPrices: { [key: string]: { [year: number]: number } };
  selectedYearData: number[];
  isSmallScreen: boolean;
}

type ChartEntry = {
  label: string,
  color: string
}

type ChartConfig = {
  [key: string]: ChartEntry;
};

const tempConfig: ChartConfig = {};
const colors = ["#ff5733", "#33ff57", "#3357ff", "#ff33a6"];

for (let i = 0; i < 4; i++) {
  const year = (new Date().getUTCFullYear() - i).toString();
  tempConfig[year] = {
    label: year,
    color: colors[i],
  };
}

const formatChartData = (currentPrices: { [key: string]: { [year: number]: number } }) => {
  return Object.keys(currentPrices).map((key) => {
    const priceData = currentPrices[key];
    return {
      hour: key, 
      ...priceData,
    };
  });
};

const RenderPriceData: React.FC<RenderPriceDataProps> = ({
  currentPrices,
  selectedYearData,
  isSmallScreen
}) => {
  const chartData = formatChartData(currentPrices);

  return (
    <ChartContainer config={tempConfig} className={ isSmallScreen ? "flex-grow w-[calc(85vw)] min-h-[220px]" : "flex-grow min-h-[220px]"}>
      <BarChart data={chartData} className="min-h-[220px]">
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey={"hour"}
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value.slice(4, 6)}
        />
        <Tooltip content={<ChartTooltipContent/>}  />
        {selectedYearData.map((item, index) => (
          <Bar
            key={index}
            dataKey={item.toString()}
            fill={colors[index % colors.length]}
            radius={4}
          />
        ))}
        <ChartLegend content={<ChartLegendContent />} />
      </BarChart>
    </ChartContainer>
  );
};

export default RenderPriceData;
