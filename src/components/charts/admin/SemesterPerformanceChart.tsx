// src/components/charts/admin/SemesterPerformanceChart.tsx

import React from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';
import { useTheme } from '../../../context/ThemeContext';

// === NEW: Chart now accepts props ===
interface SemesterPerformanceChartProps {
  seriesData: { name: string; data: number[] }[];
  categories: string[];
}

// Define a color map for our categories
const categoryColors: { [key: string]: string } = {
  'Clarity': '#F97316', // Orange
  'Engagement': '#A855F7', // Purple
  'Organization': '#3B82F6', // Blue
  'Support': '#10B981', // Green
};

const SemesterPerformanceChart: React.FC<SemesterPerformanceChartProps> = ({ seriesData, categories }) => {
  const { theme } = useTheme();

  const gridColor = theme === 'dark' ? '#4A5568' : '#E2E8F0';
  const labelColor = theme === 'dark' ? '#CBD5E0' : '#4A5568';
  
  const options: ApexOptions = {
    chart: {
      type: 'line',
      height: 350,
      toolbar: { show: false },
      zoom: { enabled: false },
      foreColor: labelColor,
    },
    colors: seriesData.map(s => categoryColors[s.name] || '#64748B'),
    stroke: {
      width: 3,
      curve: 'smooth',
    },
    markers: {
      size: 0, // No markers
      hover: {
        size: 5,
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
    yaxis: {
      min: 2.0,
      max: 5.0,
      tickAmount: 6,
      labels: {
        formatter: (val) => val.toFixed(1),
      },
    },
    grid: {
      borderColor: gridColor,
      xaxis: {
        lines: {
          show: true,
        },
      },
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
      y: {
        formatter: (val) => `${val.toFixed(2)} / 5.0`,
      },
    },
  };

  return (
    <div id="semester-performance-chart">
      <Chart
        options={options}
        series={seriesData}
        type="line"
        height={350}
      />
    </div>
  );
};

export default SemesterPerformanceChart;
