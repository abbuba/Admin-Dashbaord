// src/components/charts/admin/SparklineChart.tsx

import React from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';

// Define the component's props
interface SparklineChartProps {
  series: { data: number[] }[];
  color: string; // The color of the line (e.g., '#10B981' for green)
}

const SparklineChart: React.FC<SparklineChartProps> = ({ series, color }) => {
  const options: ApexOptions = {
    chart: {
      type: 'line',
      height: 60,
      sparkline: {
        enabled: true, // This hides all axes, legends, etc.
      },
      animations: {
        enabled: false,
      },
    },
    stroke: {
      width: 2,
      curve: 'smooth',
    },
    colors: [color],
    tooltip: {
      enabled: false, // No tooltip on these mini charts
    },
  };

  return (
    <div className="max-w-full">
      <Chart options={options} series={series} type="line" height={60} />
    </div>
  );
};

export default SparklineChart;
