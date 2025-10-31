// src/pages/ProfessorDetailAnalysis.tsx

import React, { useState } from 'react';
import PageBreadcrumb from '../components/common/PageBreadCrumb';
import PageMeta from '../components/common/PageMeta';
import { Badge } from '@/components/ui/badge';
// === FIX: Added all required icons ===
import { ArrowUpIcon, ArrowDownIcon, ListIcon, ChatIcon, TimeIcon, UserCircleIcon, CheckCircleIcon, AlertHexaIcon, ShootingStarIcon } from '../icons';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLocation } from 'react-router-dom'; // FIX: use react-router-dom

// === NEW IMPORTS (for new filters and charts) ===
import Chart from 'react-apexcharts'; // For the new line graph
import { ApexOptions } from 'apexcharts';
import { useTheme } from '../context/ThemeContext'; // For chart theming
import { Calendar as CalendarIcon } from 'lucide-react'; // For date picker icon
import { format } from 'date-fns';
import { DateRange } from 'react-day-picker';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';

// === NEW IMPORTS (for new layout) ===
import { CategoriesFilter } from '../components/common/CategoriesFilter';
import DimensionTrendChart from '../components/charts/admin/DimensionTrendChart';
import { mockPillars } from '../data/mockDashboardData'; // Import the centralized pillar data
// === FIX: Import the DateRangeFilter ===
import { DateRangeFilter } from '../components/common/DateRangeFilter'; 

// --- Helper Types & Data ---
type PillarKey = keyof typeof mockPillars;
const PROFESSOR_NAME = 'Dr. Evelyn Reed';

// Map icon names from mock data to actual icon components
// This map must be inside the component or passed as props if icons are components
const getIconForPillar = (iconName: string) => {
    switch (iconName) {
        case 'ListIcon':
            return <ListIcon />;
        case 'ChatIcon':
            return <ChatIcon />;
        case 'TimeIcon':
            return <TimeIcon />;
        case 'UserCircleIcon':
            return <UserCircleIcon />;
        default:
            return <ListIcon />;
    }
};
// ----------------------------


// --- Main Page Component ---
const ProfessorDetailAnalysis: React.FC = () => {
    const location = useLocation();
    const params = new URLSearchParams(location.search);
    const professorName = params.get('name') || PROFESSOR_NAME; 
    
    // === NEW STATE ===
    // State to control which categories are selected. Default to all.
    const [selectedCategories, setSelectedCategories] = useState<string[]>(['clarity', 'engagement', 'organization', 'support']);
    // === END NEW STATE ===

    // === NEW LOGIC: Prepare data for the chart and insight cards ===
    const chartSeries = selectedCategories.map(key => {
        const pillar = mockPillars[key as PillarKey];
        return {
            name: pillar.title.split('.')[1].trim(), // e.g., "Teaching & Clarity"
            data: pillar.trendData,
            type: 'line', // This is a score
        };
    });

    // Create a new series just for feedback count
    const feedbackSeries = {
        name: "Feedback Count",
        type: 'line', // 'area' or 'column' could also work
        data: mockPillars.clarity.feedbackCountData.map((val, i) => 
            // This is a simple mock: it sums the feedback counts of all selected categories
            selectedCategories.reduce((acc, key) => {
                const pillar = mockPillars[key as PillarKey];
                return acc + (pillar.feedbackCountData[i] || 0);
            }, 0)
        )
    };
    
    // Add the feedback series to the chart data
    const finalChartSeries = [...chartSeries, feedbackSeries];
    
    const chartCategories = ['Week 1', 'Week 2', 'Week 3', 'Week 4']; // Mocked x-axis

    // Combine insights from all selected categories
    const allStrengths = selectedCategories.flatMap(key => mockPillars[key as PillarKey].strengths);
    const allWeaknesses = selectedCategories.flatMap(key => mockPillars[key as PillarKey].weaknesses);
    const allSuggestions = selectedCategories.flatMap(key => mockPillars[key as PillarKey].aiSuggestions);
    // === END NEW LOGIC ===

    return (
        <>
            <PageMeta
                title={`Analysis: ${professorName} | University Admin`}
                description={`Detailed performance analysis for Professor ${professorName}.`}
            />
            <PageBreadcrumb pageTitle={`${professorName} - Teaching Dimensions`} />

            {/* === NEW FILTER BAR (from screenshot) === */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-white/[0.03] md:p-6 mb-6">
                <div className="flex flex-wrap items-center gap-4">
                    {/* Timeframe */}
                    <div className="flex-1 min-w-[200px] sm:min-w-0">
                        <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Timeframe</label>
                        <DateRangeFilter />
                    </div>

                    {/* Categories */}
                    <div className="flex-1 min-w-[200px] sm:min-w-0">
                        <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Categories</label>
                        <CategoriesFilter 
                          selectedValues={selectedCategories} 
                          onChange={setSelectedCategories} 
                        />
                    </div>

                    {/* Semester Type */}
                    <div className="flex-1 min-w-[200px] sm:min-w-0">
                        <label className="mb-1.5 block text-xs font-medium text-gray-500 dark:text-gray-400">Semester Type</label>
                        <Select defaultValue="all">
                            <SelectTrigger className="w-full h-9 text-sm">
                                <SelectValue placeholder="Select Semester" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Semesters</SelectItem>
                                <SelectItem value="odd">Odd Semester</SelectItem>
                                <SelectItem value="even">Even Semester</SelectItem>
                                <SelectItem value="summer">Summer Term</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </div>
            {/* === END: NEW FILTER BAR === */}

            {/* === NEW LAYOUT: 2-Column Grid === */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

                {/* Left Column: Big Chart */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
                        <h5 className="text-lg font-semibold text-gray-800 dark:text-white/90 mb-4">
                            Category Trends
                        </h5>
                        <DimensionTrendChart 
                            seriesData={finalChartSeries} 
                            categories={chartCategories} 
                        />
                    </div>
                </div>

                {/* Right Column: Insight Cards */}
                <div className="lg:col-span-1 space-y-6">
                    {/* Strengths Card */}
                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
                        <h6 className="text-lg font-semibold text-green-600 mb-2 flex items-center">
                            <CheckCircleIcon className="w-5 h-5 mr-2" /> Strengths
                        </h6>
                        <ul className="list-disc list-outside pl-5 text-sm text-gray-700 dark:text-gray-300 space-y-1">
                            {allStrengths.length > 0 ? (
                                allStrengths.map((s, i) => <li key={`s-${i}`}>{s}</li>)
                            ) : (
                                <li>No specific strengths found for this selection.</li>
                            )}
                        </ul>
                    </div>

                    {/* Weaknesses Card */}
                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
                        <h6 className="text-lg font-semibold text-red-600 mb-2 flex items-center">
                           <AlertHexaIcon className="w-5 h-5 mr-2" /> Improvement Areas
                        </h6>
                        <ul className="list-disc list-outside pl-5 text-sm text-gray-700 dark:text-gray-300 space-y-1">
                             {allWeaknesses.length > 0 ? (
                                allWeaknesses.map((w, i) => <li key={`w-${i}`}>{w}</li>)
                            ) : (
                                <li>No specific improvement areas found.</li>
                            )}
                        </ul>
                    </div>

                    {/* AI Suggestions Card */}
                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
                        <h6 className="text-lg font-semibold text-brand-500 mb-2 flex items-center">
                            <ShootingStarIcon className="w-5 h-5 mr-2" /> AI Actionable Suggestions
                        </h6>
                        <ul className="list-disc list-outside pl-5 text-sm text-gray-700 dark:text-gray-300 space-y-1">
                            {allSuggestions.length > 0 ? (
                                allSuggestions.map((s, i) => <li key={`sug-${i}`}>{s}</li>)
                            ) : (
                                <li>No specific suggestions for this selection.</li>
                            )}
                        </ul>
                    </div>
                </div>
            </div>
            {/* === END NEW LAYOUT === */}
        </>
    );
};

