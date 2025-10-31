// src/components/charts/admin/SentimentOverTimeChart.tsx

import React from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';
import { useTheme } from '../../../context/ThemeContext'; //

const mockTrendData = {
  categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  sentiment: [7.5, 7.6, 7.8, 8.1, 8.0, 8.2, 8.1, 8.3, 8.5, 8.4, 8.6, 8.7],
};

const SentimentOverTimeChart: React.FC = () => {
  const { theme } = useTheme();

  const gridColor = theme === 'dark' ? '#4A5568' : '#E2E8F0';
  const labelColor = theme === 'dark' ? '#CBD5E0' : '#4A5568';
  const lineStrokeColor = theme === 'dark' ? '#818CF8' : '#465FFF';

  const options: ApexOptions = {
    chart: {
      type: 'area', // Use 'area' for a line graph with a filled bottom
      height: 350,
      toolbar: {
        show: false,
      },
      foreColor: labelColor,
    },
    colors: [lineStrokeColor],
    dataLabels: {
      enabled: false,
    },
    stroke: {
      curve: 'smooth',
      width: 2,
    },
    fill: {
      type: 'gradient',
      gradient: {
        opacityFrom: 0.3,
        opacityTo: 0,
      },
    },
    xaxis: {
      categories: mockTrendData.categories,
      labels: {
        style: {
          colors: labelColor,
        },
      },
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
    yaxis: {
      title: {
        text: 'Average Sentiment ( / 10)',
        style: {
          color: labelColor,
        },
      },
      min: 0,
      max: 10,
    },
    grid: {
      borderColor: gridColor,
      yaxis: {
        lines: {
          show: true,
        },
      },
      xaxis: {
        lines: {
          show: false,
        },
      },
    },
    tooltip: {
      theme: theme,
      y: {
        formatter: (val) => val.toFixed(1),
      },
    },
  };

  const series = [
    {
      name: 'Sentiment',
      data: mockTrendData.sentiment,
    },
  ];

  return (
    <div className="max-w-full overflow-x-auto custom-scrollbar">
      <div id="chart-sentiment-over-time" className="min-w-[500px]">
        <Chart options={options} series={series} type="area" height={350} />
      </div>
    </div>
  );
};

export default SentimentOverTimeChart;
