// src/components/charts/admin/DimensionTrendChart.tsx

import React from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';
import { useTheme } from '../../../context/ThemeContext'; //

// Define the shape of the data and props
interface DimensionTrendChartProps {
  seriesData: { name: string; type: string; data: number[] }[]; // Added 'type'
  categories: string[];
}

// Define a color map for our categories
const categoryColors: { [key: string]: string } = {
  'Teaching & Clarity': '#3B82F6', // Blue
  'Engagement & Interaction': '#10B981', // Green
  'Punctuality & Organization': '#F97316', // Orange
  'Approachability & Support': '#A855F7', // Purple
  'Feedback Count': '#64748B', // Gray
};

const DimensionTrendChart: React.FC<DimensionTrendChartProps> = ({ seriesData, categories }) => {
  const { theme } = useTheme();

  const gridColor = theme === 'dark' ? '#374151' : '#E5E7EB'; // Darker/lighter grid
  const labelColor = theme === 'dark' ? '#CBD5E0' : '#4A5568';
  
  const options: ApexOptions = {
    chart: {
      type: 'line',
      height: 350,
      toolbar: { show: false },
      zoom: { enabled: false },
      foreColor: labelColor,
      fontFamily: 'Outfit, sans-serif',
    },
    // Use the dynamic colors from our map
    colors: seriesData.map(s => categoryColors[s.name] || '#64748B'),
    stroke: {
      width: seriesData.map(s => s.type === 'line' ? 3 : 2), // Thicker line for score, thinner for count
      curve: 'smooth',
      dashArray: seriesData.map(s => s.type === 'line' ? 0 : 5), // Dashed line for feedback count
    },
    markers: {
      size: 4,
      hover: {
        size: 6,
      },
    },
    xaxis: {
      categories: categories,
      labels: {
        style: {
          colors: labelColor,
          fontSize: '12px',
        },
      },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: [
      // === Y-Axis 1 (Left): Score ===
      {
        seriesName: 'Teaching & Clarity', // Match any of the score series
        min: 0,
        max: 10,
        tickAmount: 5,
        title: {
          text: 'Score ( / 10)',
          style: {
            fontWeight: 500,
          }
        },
        labels: {
          formatter: (val) => val.toFixed(1),
        },
      },
      // === Y-Axis 2 (Right): Feedback Count ===
      {
        seriesName: 'Feedback Count', // Match the feedback series
        opposite: true,
        title: {
          text: 'Feedback Count',
          style: {
            fontWeight: 500,
          }
        },
        labels: {
          formatter: (val) => val.toFixed(0),
        },
      },
    ],
    grid: {
      borderColor: gridColor,
      yaxis: {
        lines: {
          show: true,
        },
      },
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
          if (seriesName === 'Feedback Count') {
            return `${val.toFixed(0)} responses`;
          }
          return `${val.toFixed(2)} / 10.0`;
        },
      },
    },
  };

  return (
    <div id="dimension-trend-chart">
      <Chart
        options={options}
        series={seriesData}
        type="line"
        height={350}
      />
    </div>
  );
};

export default DimensionTrendChart;
