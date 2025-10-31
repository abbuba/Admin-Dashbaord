// src/pages/TrendAnalysis.tsx

import React, { useState, useMemo } from 'react'; // <-- IMPORT useState and useMemo
import PageBreadcrumb from '../components/common/PageBreadCrumb';
import PageMeta from '../components/common/PageMeta';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CategoriesFilter } from '../components/common/CategoriesFilter';
import { cn } from '@/lib/utils';
import { Calendar as CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { DateRange } from 'react-day-picker';

// Import the charts
import SemesterPerformanceChart from '../components/charts/admin/SemesterPerformanceChart';
import WeeklyTrendChart from '../components/charts/admin/WeeklyTrendChart';

// Import the new mock data
import { mockTrendData } from '../data/mockTrendData';

// Helper map to connect filter 'value' to data 'key'
const categoryMap: { [key: string]: { name: string, dataKey: keyof typeof mockTrendData } } = {
  'clarity': { name: 'Clarity', dataKey: 'clarity' },
  'engagement': { name: 'Engagement', dataKey: 'engagement' },
  'organization': { name: 'Organization', dataKey: 'organization' },
  'support': { name: 'Support', dataKey: 'support' },
};

const TrendAnalysis: React.FC = () => {
  // State for the new filter bar
  const [timeframe, setTimeframe] = useState<string>('weekly');
  const [date, setDate] = useState<DateRange | undefined>({
    from: new Date(new Date().setDate(new Date().getDate() - 7)),
    to: new Date(),
  });
  
  // State for the categories filter
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['clarity', 'engagement', 'organization', 'support']);

  // === NEW LOGIC: Make charts interactive and robust ===
  // Ensure all series we pass to charts have the same length and aligned x-axis labels.
  const semesterChartSeries = useMemo(() => {
    if (!selectedCategories || selectedCategories.length === 0) return [];

    // Find min length across selected semester series (defensive)
    const lengths = selectedCategories.map(key => {
      const config = categoryMap[key];
      const arr = mockTrendData[config.dataKey]?.semesterData || [];
      return Array.isArray(arr) ? arr.length : 0;
    });
    // fallback to semesters length if none present
    const fallback = mockTrendData.semesters?.length || 0;
    const minLen = Math.max(0, Math.min(...lengths.concat(fallback)));

    // Trim/align each series to minLen and build series objects
    return selectedCategories.map(key => {
      const config = categoryMap[key];
      const fullArray = mockTrendData[config.dataKey]?.semesterData || [];
      const data = minLen > 0 ? fullArray.slice(0, minLen) : fullArray;
      return {
        name: config.name,
        data,
      };
    });
  }, [selectedCategories]);

  const weeklyChartSeries = useMemo(() => {
    // If no categories selected, still show feedback count if available
    const selected = selectedCategories && selectedCategories.length > 0 ? selectedCategories : [];

    // Collect arrays for selected categories
    const seriesArrays: number[][] = selected.map(key => {
      const config = categoryMap[key];
      const arr = (mockTrendData[config.dataKey]?.weeklyData as number[]) || [];
      return Array.isArray(arr) ? arr : [];
    });

    // also include feedback count array
    const feedbackArr = (mockTrendData.feedbackCount?.weeklyData as number[]) || [];
    const allArrays = [...seriesArrays, feedbackArr];

    // compute minimum length across all series to avoid mismatched lengths (this fixes the chart disappearing)
    const lengths = allArrays.map(a => a.length || 0);
    const minLen = lengths.length ? Math.min(...lengths) : 0;

    // Build the trimmed/ aligned categories (dates)
    const allDates = Array.isArray(mockTrendData.dates) ? mockTrendData.dates : [];
    const trimmedDates = minLen > 0 ? allDates.slice(0, minLen) : allDates;

    // Build the series in the original format your WeeklyTrendChart expects:
    // an array of { name, type, data } objects where data is trimmed to minLen
    const scoreSeries = selected.map((key, idx) => {
      const config = categoryMap[key];
      const full = (mockTrendData[config.dataKey]?.weeklyData as number[]) || [];
      const data = minLen > 0 ? full.slice(0, minLen) : full;
      return {
        name: config.name,
        type: 'line',
        data,
      };
    });

    const trimmedFeedback = minLen > 0 ? feedbackArr.slice(0, minLen) : feedbackArr;

    return {
      // series array like before (scores + feedback)
      series: [
        ...scoreSeries,
        {
          name: 'Feedback count',
          type: 'line',
          data: trimmedFeedback,
        }
      ],
      // aligned categories/dates to pass to the chart
      categories: trimmedDates,
    };
  }, [selectedCategories]);

  // === END NEW LOGIC ===

  return (
    <>
      <PageMeta
        title="Trend Analysis | University Admin"
        description="View trends for sentiment, feedback, and categories across semesters."
      />
      {/* Page Title and Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">
          Trends
        </h2>
        <PageBreadcrumb pageTitle="Trends" />
      </div>

      {/* */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-white/[0.03] md:p-6 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          
          {/* Timeframe */}
          <div className="w-full sm:w-auto">
            <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Timeframe</label>
            <Select value={timeframe} onValueChange={setTimeframe}>
              <SelectTrigger className="w-full sm:w-[150px] h-9 text-sm">
                <SelectValue placeholder="Select Timeframe" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="custom">Custom</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Date Range (if Custom) */}
          <div className="w-full sm:w-auto">
            <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Date Range (if Custom)</label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  id="date"
                  variant={'outline'}
                  className={cn(
                    'w-full sm:w-[240px] justify-start text-left font-normal h-9 text-sm',
                    !date && 'text-muted-foreground',
                  )}
                  disabled={timeframe !== 'custom'}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date?.from ? (
                    date.to ? (
                      <>
                        {format(date.from, 'LLL dd, y')} - {format(date.to, 'LLL dd, y')}
                      </>
                    ) : (
                      format(date.from, 'LLL dd, y')
                    )
                  ) : (
                    <span>Pick a date range</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  initialFocus
                  mode="range"
                  defaultMonth={date?.from}
                  selected={date}
                  onSelect={setDate}
                  numberOfMonths={2}
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Categories */}
          <div className="w-full sm:w-auto">
            <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Categories</label>
            <CategoriesFilter 
              selectedValues={selectedCategories} 
              onChange={setSelectedCategories} 
            />
          </div>

          {/* Semester Type */}
          <div className="w-full sm:w-auto">
            <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Semester Type</label>
            <Select defaultValue="all">
              <SelectTrigger className="w-full sm:w-[150px] h-9 text-sm">
                <SelectValue placeholder="Select Semester" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Semesters</SelectItem>
                <SelectItem value="odd">Odd Semesters</SelectItem>
                <SelectItem value="even">Even Semesters</SelectItem>
                <SelectItem value="summer">Summer Terms</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
      {/* */}

      {/* */}
      <div className="space-y-6">
        
        {/* Card 1: Performance Across Semesters */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
            
            {/* The Chart (3/4 width) */}
            <div className="lg:col-span-3">
              <h5 className="text-lg font-semibold text-gray-800 dark:text-white/90 mb-1">
                Performance Across Semesters
              </h5>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                Overall & category scores for selected semester types
              </p>
              {/* === Pass filtered data to the chart === */}
              <SemesterPerformanceChart 
                seriesData={semesterChartSeries}
                categories={mockTrendData.semesters}
              />
            </div>

            {/* The Summary Panel (1/4 width) */}
            <div className="lg:col-span-1 lg:border-l lg:pl-6 border-gray-200 dark:border-gray-700">
              <h5 className="text-lg font-semibold text-gray-800 dark:text-white/90 mb-1">
                Summary
              </h5>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                Insights for selected timeframe & categories
              </p>

              <div className="space-y-5">
                {/* Metric 1 */}
                <div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">Avg. Score (Selected Categories)</span>
                  <div className="flex items-end gap-2">
                    <h4 className="text-3xl font-bold text-gray-800 dark:text-white/90">
                      4.17 / 5
                    </h4>
                    <span className="text-sm font-medium text-red-500">-0.06 pts change</span>
                  </div>
                </div>
                {/* Metric 2 */}
                <div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">Feedback</span>
                  <h4 className="text-3xl font-bold text-gray-800 dark:text-white/90">
                    84
                  </h4>
                  <span className="text-sm text-gray-500 dark:text-gray-400">total responses</span>
                </div>
                {/* Top Performing */}
                <div>
                  <span className="text-sm font-semibold text-gray-800 dark:text-white/90">Top Performing</span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <Badge variant="default" className="bg-orange-100 text-orange-700">Clarity</Badge>
                    <Badge variant="default" className="bg-purple-100 text-purple-700">Engagement</Badge>
                    <Badge variant="default" className="bg-emerald-100 text-emerald-700">Support</Badge>
                  </div>
                </div>
                {/* Area to Focus */}
                <div>
                  <span className="text-sm font-semibold text-gray-800 dark:text-white/90">Area to Focus</span>
                  <p className="text-sm text-amber-600 dark:text-amber-400 mt-1">
                    <span className="font-semibold">Engagement (3.85)</span> requires attention based on selected data.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Weekly Trends */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
          <h5 className="text-lg font-semibold text-gray-800 dark:text-white/90 mb-1">
            Weekly Trends
          </h5>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            Score progression vs. feedback count for selected timeframe
          </p>
          {/* === Pass filtered data to the chart === */}
          {/* WeeklyTrendChart now receives an object with .series and .categories (aligned) */}
          <WeeklyTrendChart 
            seriesData={weeklyChartSeries.series}
            categories={weeklyChartSeries.categories}
          />
        </div>
      </div>
      {/* */}
    </>
  );
};

export default TrendAnalysis;

