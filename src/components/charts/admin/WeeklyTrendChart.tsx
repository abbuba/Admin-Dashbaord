// src/components/charts/admin/WeeklyTrendChart.tsx

import React from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';
import { useTheme } from '../../../context/ThemeContext'; //
// We no longer import mock data here, it will be passed as props

// === NEW: Chart now accepts props ===
interface WeeklyTrendChartProps {
  seriesData: { name: string; type: string; data: number[] }[];
  categories: string[];
}

// Define a color map for our categories
const categoryColors: { [key: string]: string } = {
  'Clarity': '#F97316', // Orange
  'Engagement': '#A855F7', // Purple
  'Organization': '#3B82F6', // Blue
  'Support': '#10B981', // Green
  'Feedback count': '#64748B', // Gray
};

const WeeklyTrendChart: React.FC<WeeklyTrendChartProps> = ({ seriesData, categories }) => {
  const { theme } = useTheme();

  const gridColor = theme === 'dark' ? '#4A5568' : '#E2E8F0';
  const labelColor = theme === 'dark' ? '#CBD5E0' : '#4A5568';
  
  // === FIX START ===
  // Find the first series that is NOT 'Feedback count' to anchor the Y-axis
  // This makes the chart dynamic.
  const firstScoreSeriesName = 
    seriesData.find(s => s.name !== 'Feedback count')?.name || 'Clarity';
  // === FIX END ===

  const options: ApexOptions = {
    chart: {
      height: 350,
      type: 'line',
      toolbar: { show: false },
      zoom: { enabled: false },
      foreColor: labelColor,
    },
    colors: seriesData.map(s => categoryColors[s.name] || '#64748B'),
    stroke: {
      width: 3,
      curve: 'smooth',
      // Make feedback count dashed
      dashArray: seriesData.map(s => s.name === 'Feedback count' ? 5 : 0),
    },
    markers: {
      size: 4,
      strokeWidth: 2,
      hover: {
        size: 6,
      },
    },
    xaxis: {
      categories: categories,
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: [
      // Left Y-Axis (Scores)
      {
        // === FIX: Use the dynamic series name ===
        seriesName: firstScoreSeriesName, 
        min: 2.5,
        max: 5.0,
        tickAmount: 5,
        title: {
          text: 'Score ( / 5.0)',
        },
        labels: {
          formatter: (val) => val.toFixed(1),
        },
      },
      // Right Y-Axis (Feedback Count)
      {
        seriesName: 'Feedback count', 
        opposite: true,
        min: 0,
        max: (maxVal) => Math.max(maxVal, 16), // Dynamic max
        tickAmount: 4,
        title: {
          text: 'Feedback Count',
        },
        labels: {
          formatter: (val) => val.toFixed(0),
        },
      },
    ],
    grid: {
      borderColor: gridColor,
    },
    legend: {
      position: 'bottom',
      horizontalAlign: 'center',
      markers: {
        radius: 12,
      },
    },
    tooltip: {
      theme: theme,
      shared: true,
      intersect: false,
      y: {
        formatter: (val, { seriesName }) => {
          if (seriesName === 'Feedback count') {
            return val.toFixed(0);
          }
          return `${val.toFixed(2)} / 5.0`;
        },
      },
    },
  };

  return (
    <div id="weekly-trend-chart">
      <Chart options={options} series={seriesData} type="line" height={350} />
    </div>
  );
};

export default WeeklyTrendChart;
