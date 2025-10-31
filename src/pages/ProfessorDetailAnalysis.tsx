// src/pages/ProfessorDetailAnalysis.tsx

import React, { useState } from 'react';
import PageBreadcrumb from '../components/common/PageBreadCrumb';
import PageMeta from '../components/common/PageMeta';
import { Badge } from '@/components/ui/badge';
import { ArrowUpIcon, ArrowDownIcon, ListIcon, ChatIcon } from '../icons';
import { Clock } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLocation } from 'react-router';


// Import all the new/updated components
import { CategoriesFilter } from '../components/common/CategoriesFilter';
import DimensionTrendChart from '../components/charts/admin/DimensionTrendChart';
import { DateRangeFilter } from '../components/common/DateRangeFilter';

// --- Mock Data for 4 Pillars ---
const mockPillars = {
    clarity: {
        title: "1. Teaching & Clarity",
        score: 8.9,
        trend: 0.4,
        strengths: ['Clear concept breakdowns', 'Use of real-world examples'],
        weaknesses: ['More visual aids requested'],
        icon: <ListIcon />,
        trendData: [8.2, 8.5, 8.4, 8.9],
        aiSuggestions: [
            "Suggestion: Introduce 1-2 visual aids (diagrams, flowcharts) per lecture to improve comprehension.",
            "Action Item: Record and share a 5-minute summary video for complex topics."
        ]
    },
    engagement: {
        title: "2. Engagement & Interaction",
        score: 8.2,
        trend: 0.0,
        strengths: ['Encourages discussion and debates', 'Includes polls and Q&A'],
        weaknesses: ['Some students remain passive in group work'],
        icon: <ChatIcon />,
        trendData: [8.0, 8.2, 8.2, 8.2],
        aiSuggestions: [
            "Suggestion: Use 'cold-calling' or small group breakouts to involve students who are less participatory.",
        ]
    },
    organization: {
        title: "3. Punctuality & Organization",
        score: 9.1,
        trend: 0.8,
        strengths: ['Consistent class start times', 'Well-planned weekly material flow'],
        weaknesses: ['Occasional delay in returning graded work'],
        icon: <Clock />,
        trendData: [8.5, 8.7, 9.0, 9.1],
        aiSuggestions: [
            "Suggestion: Set a clear 7-day grading return policy in the syllabus.",
        ]
    },
    support: {
        title: "4. Approachability & Support",
        score: 8.7,
        trend: 0.5,
        strengths: ['Quick email responses', 'Helpful during project phase'],
        weaknesses: ['Needs more available office hours outside class'],
        icon: <ListIcon />,
        trendData: [8.1, 8.4, 8.5, 8.7],
        aiSuggestions: [
            "Suggestion: Add one additional 'virtual-only' office hour per week to increase availability.",
        ]
    },
};
type PillarKey = keyof typeof mockPillars;
const PROFESSOR_NAME = 'Dr. Evelyn Reed';
// ----------------------------------------

// --- Reusable Component for Each Pillar Card (Used in 2x2 Grid) ---
interface PillarCardProps {
    pillar: typeof mockPillars[PillarKey];
}
const PillarCard: React.FC<PillarCardProps> = ({ pillar }) => {
    const { title, score, trend, strengths, weaknesses, icon } = pillar;
    const isPositiveTrend = trend >= 0;
    const trendIcon = isPositiveTrend ? <ArrowUpIcon className="h-4 w-4" /> : <ArrowDownIcon className="h-4 w-4" />;
    const trendBadgeColor = isPositiveTrend ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700';
    const trendIconColor = isPositiveTrend ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400';
    
    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-white/[0.03] md:p-6 flex flex-col">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h5 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">{title}</h5>
                    <span className="text-3xl font-bold text-gray-800 dark:text-white/90">
                        {score.toFixed(1)} / 10
                    </span>
                    <Badge variant="default" className={`mt-1.5 ${trendBadgeColor}`}>
                        {trendIcon} {Math.abs(trend).toFixed(1)} vs. last term
                    </Badge>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                    {React.cloneElement(icon as React.ReactElement, { className: `w-6 h-6 ${trendIconColor}` })}
                </div>
            </div>
            <hr className="dark:border-gray-700 mb-4" />
            <div className="flex-1 space-y-3">
                <div>
                    <h6 className="text-sm font-semibold text-green-600 mb-1">✅ Strengths:</h6>
                    <ul className="list-disc list-outside pl-5 text-xs text-gray-700 dark:text-gray-300 space-y-0.5">
                        {strengths.map((s, i) => <li key={`s-${i}`}>{s}</li>)}
                    </ul>
                </div>
                <div>
                    <h6 className="text-sm font-semibold text-red-600 mb-1">⚠️ Improvement Areas:</h6>
                    <ul className="list-disc list-outside pl-5 text-xs text-gray-700 dark:text-gray-300 space-y-0.5">
                        {weaknesses.map((w, i) => <li key={`w-${i}`}>{w}</li>)}
                    </ul>
                </div>
            </div>
        </div>
    );
};

// --- Main Page Component ---
const ProfessorDetailAnalysis: React.FC = () => {
    const location = useLocation();
    const params = new URLSearchParams(location.search);
    const professorName = params.get('name') || PROFESSOR_NAME; 
    
    // === NEW STATE ===
    // State to control which categories are selected. Default to 'clarity'.
    const [selectedCategories, setSelectedCategories] = useState<string[]>(['clarity']);
    // === END NEW STATE ===

    // === NEW LOGIC: Prepare data for the chart and insight cards ===
    const chartSeries = selectedCategories.map(key => {
        const pillar = mockPillars[key as PillarKey];
        return {
            name: pillar.title.split('.')[1].trim(), // e.g., "Teaching & Clarity"
            data: pillar.trendData,
        };
    });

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
                        {/* We use the DateRangeFilter for Timeframe + Custom Date */}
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
                            seriesData={chartSeries} 
                            categories={chartCategories} 
                        />
                    </div>
                </div>

                {/* Right Column: Insight Cards */}
                <div className="lg:col-span-1 space-y-6">
                    {/* Strengths Card */}
                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
                        <h6 className="text-lg font-semibold text-green-600 mb-2">✅ Strengths</h6>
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
                        <h6 className="text-lg font-semibold text-red-600 mb-2">⚠️ Improvement Areas</h6>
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
                        <h6 className="text-lg font-semibold text-brand-500 mb-2">🧠 AI Actionable Suggestions</h6>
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

export default ProfessorDetailAnalysis;
