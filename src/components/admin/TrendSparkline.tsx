import React from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';
import { ArrowUpIcon, ArrowDownIcon } from '../../icons';

interface TrendData {
  currentSentiment: number;
  lastTermSentiment: number;
  history: number[];
}

interface TrendSparklineProps {
  data: TrendData;
}

const TrendSparkline: React.FC<TrendSparklineProps> = ({ data }) => {
  const { currentSentiment, lastTermSentiment, history } = data;
  const change = currentSentiment - lastTermSentiment;
  const isPositive = change >= 0;

  const color = isPositive ? '#10B981' : '#EF4444';
  const trendTextClass = isPositive ? 'text-green-600' : 'text-red-600';
  const trendIcon = isPositive ? (
    <ArrowUpIcon className="w-3 h-3 fill-current" />
  ) : (
    <ArrowDownIcon className="w-3 h-3 fill-current" />
  );

  const options: ApexOptions = {
    chart: {
      type: 'line',
      height: 30,
      width: 70,
      sparkline: { enabled: true },
      animations: { enabled: false },
    },
    stroke: {
      curve: 'smooth',
      width: 1.5,
    },
    colors: [color],
    tooltip: { enabled: false },
    xaxis: { categories: ['T-3', 'T-2', 'T-1', 'Current'] },
    yaxis: {
      min: Math.min(...history) - 0.2,
      max: Math.max(...history) + 0.2,
      labels: { show: false },
    },
    grid: { show: false },
  };

  const series = [{ data: history }];

  return (
    <div className="flex items-center gap-2">
      <div className="flex-shrink-0">
        <Chart options={options} series={series} type="line" height={30} width={70} />
      </div>
      <div className="flex flex-col items-start justify-center">
        <div className={`flex items-center text-xs font-semibold ${trendTextClass}`}>
          {trendIcon}
          <span className="ml-0.5">{Math.abs(change).toFixed(1)}</span>
        </div>
        <span className="text-xs text-gray-500 dark:text-gray-400">vs. last term</span>
      </div>
    </div>
  );
};

export default TrendSparkline;

