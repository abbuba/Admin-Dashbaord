// src/components/charts/admin/SentimentBySubjectChart.tsx

import React from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';
import { useTheme } from '../../../context/ThemeContext'; //

// Mock data
const mockSubjectData = {
  subjects: ['PSTJ', 'DDCOA', 'DM', 'LSE', 'DTI', 'CONSULLING'],
  sentiments: [8.5, 7.2, 9.1, 6.8, 7.9, 8.1],
  responseCounts: [150, 120, 180, 95, 110, 135],
};

const mockSentimentReasons: { [key: string]: { positive: string[]; negative: string[] } } = {
  PSTJ: { positive: ['Engaging lectures', 'Clear explanations'], negative: ['Pacing sometimes fast'] },
  DDCOA: { positive: ['Interesting assignments'], negative: ['Complex topics', 'Exam difficulty'] },
  DM: { positive: ['Very well structured', 'Helpful examples', 'Approachable'], negative: [] },
  LSE: { positive: ['Relevant content'], negative: ['Too much theory', 'Dry lectures', 'Grading unclear'] },
  DTI: { positive: ['Practical skills taught'], negative: ['Group project issues'] },
  CONSULLING: { positive: ['Good case studies', 'Real-world application'], negative: [] },
};

const SentimentBySubjectChart: React.FC = () => {
  const { theme } = useTheme();

  const gridColor = theme === 'dark' ? '#4A5568' : '#E2E8F0';
  const labelColor = theme === 'dark' ? '#CBD5E0' : '#4A5568';
  const barColor = theme === 'dark' ? '#6366F1' : '#465FFF';

  const options: ApexOptions = {
    chart: {
      type: 'bar',
      height: 350,
      toolbar: { show: false },
      foreColor: labelColor,
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '55%',
        borderRadius: 4,
        dataLabels: { position: 'top' },
      },
    },
    colors: [barColor],
    dataLabels: {
      enabled: true,
      formatter: (val) => val.toString(),
      offsetY: -20,
      style: { fontSize: '12px', colors: [labelColor] },
    },
    stroke: { show: true, width: 2, colors: ['transparent'] },
    xaxis: {
      categories: mockSubjectData.subjects,
      labels: { style: { colors: labelColor } },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      title: { text: 'Average Sentiment ( / 10)', style: { color: labelColor } },
      min: 0,
      max: 10,
      labels: { style: { colors: labelColor } },
    },
    grid: {
      borderColor: gridColor,
      yaxis: { lines: { show: true } },
      xaxis: { lines: { show: false } },
    },
    
    // === NEW/UPDATED CODE START ===
    // This configuration fixes the "grey box" and text overflow issues.
    tooltip: {
      enabled: true,
      
      // Setting theme to 'undefined' removes the default ApexCharts grey box.
      theme: undefined, 
      
      // We create the entire tooltip box ourselves.
      custom: function ({ series, seriesIndex, dataPointIndex, w }) {
        const sentiment = series[seriesIndex][dataPointIndex];
        const subject = w.globals.labels[dataPointIndex];
        const responseCount = mockSubjectData.responseCounts[dataPointIndex];
        const reasons = mockSentimentReasons[subject] || { positive: [], negative: [] };
        
        const positiveReasons =
          reasons.positive.length > 0
            ? reasons.positive.map((r) => `<li>${r}</li>`).join('')
            : `<li class="italic ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}">No positive comments.</li>`;

        const negativeReasons =
          reasons.negative.length > 0
            ? reasons.negative.map((r) => `<li>${r}</li>`).join('')
            : `<li class="italic ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}">No negative comments.</li>`;

        // The outer div is now the *only* box.
        // We set its background, border, shadow, and text colors manually.
        // Using 'list-outside' and 'pl-5' fixes the text overflow issue.
        return `
          <div class="min-w-[240px] rounded-lg shadow-lg p-3 ${
            theme === 'dark'
              ? 'bg-gray-800 border border-gray-700 text-gray-200'
              : 'bg-white border border-gray-200 text-gray-700'
          }">
            <div class="font-bold mb-1 text-base">${subject}</div>
            <div class="mb-2 text-sm">
              <div>Score: <span class="font-semibold">${sentiment.toFixed(
                1,
              )} / 10</span></div>
              <div>Responses: <span class="font-semibold">${responseCount}</span></div>
            </div>
            
            <div class="border-t ${
              theme === 'dark' ? 'border-gray-700' : 'border-gray-200'
            } mt-2 pt-2">
              <div class="font-semibold text-green-500 text-sm">What's going well:</div>
              <ul class="list-disc list-outside pl-5 text-xs mt-1 ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
              }">
                ${positiveReasons}
              </ul>
              
              <div class="font-semibold text-red-500 text-sm mt-2">Needs improvement:</div>
              <ul class="list-disc list-outside pl-5 text-xs mt-1 ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
              }">
                ${negativeReasons}
              </ul>
            </div>
          </div>
        `;
      },
    },
    // === NEW CODE END ===
  };

  const series = [
    {
      name: 'Sentiment',
      data: mockSubjectData.sentiments,
    },
  ];

  return (
    <>
      {/* Container for the chart. 
        REMOVED overflow-x-auto to prevent tooltip clipping.
      */}
      <div className="max-w-full custom-scrollbar">
        <div id="chart-sentiment-by-subject" className="min-w-[500px]">
          <Chart
            options={options}
            series={series}
            type="bar"
            height={350}
            key={theme}
          />
        </div>
      </div>
    </>
  );
};

export default SentimentBySubjectChart;
