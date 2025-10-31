// src/pages/SubjectProfessorPerformance.tsx

import React, { useState } from 'react';
import { Link } from 'react-router'; // <--- FIX: Imported Link here
import PageBreadcrumb from '../components/common/PageBreadCrumb';
import PageMeta from '../components/common/PageMeta';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DateRangeFilter } from '../components/common/DateRangeFilter';
import TrendSparkline from '../components/admin/TrendSparkline';
import { ArrowRightIcon } from '../icons'; 
import { mockProfessorPerformance, mockSubjectChartData, ProfessorPerformance, mockSentimentReasons } from '../data/mockDashboardData'; 

// Helper to determine badge color based on sentiment score
const getSentimentVariant = (sentiment: number): 'default' | 'secondary' | 'destructive' => {
    if (sentiment >= 8.0) return 'default';
    if (sentiment >= 7.0) return 'secondary';
    return 'destructive';
};

// Component to display the AI Insights for a single professor/subject combo
const ProfessorInsightsPanel: React.FC<{ data: ProfessorPerformance | undefined, subject: string }> = ({ data, subject }) => {
    // Logic to handle default/missing data insights (using overall subject trends)
    if (!data || data.professor === 'No Data Available') {
        const overallSubjectInsights = mockSentimentReasons[subject] || {positive: [], negative: []};

        return (
            <div className="space-y-4">
                 <h5 className="text-xl font-semibold text-gray-800 dark:text-white/90">
                    Insights for {subject}
                </h5>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                    **Drilldown data unavailable.** Showing overall subject trends:
                </p>
                <div className="text-sm font-medium text-green-500">Top Positive Themes (Overall)</div>
                <ul className="list-disc list-outside pl-5 text-xs text-gray-600 dark:text-gray-400 space-y-1">
                    {overallSubjectInsights.positive.slice(0, 3).map((theme, idx) => <li key={`pos-${idx}`}>{theme}</li>)}
                </ul>
                <div className="text-sm font-medium text-red-500 mt-4">Top Areas for Improvement (Overall)</div>
                 <ul className="list-disc list-outside pl-5 text-xs text-gray-600 dark:text-gray-400 space-y-1">
                    {overallSubjectInsights.negative.slice(0, 3).map((theme, idx) => <li key={`neg-${idx}`}>{theme}</li>)}
                </ul>
            </div>
        )
    }

    // Logic for displaying specific professor insights
    return (
        <div className="space-y-4">
            <h5 className="text-xl font-semibold text-gray-800 dark:text-white/90">
                Insights: {data.professor}
            </h5>
            
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Score: {data.avgSentiment.toFixed(1)}/10, {data.feedbackCount} responses.
            </p>

            <hr className="dark:border-gray-700" />
            
            <div>
                <span className="text-sm font-medium text-green-500">
                    Top Strengths
                </span>
                <ul className="list-disc list-outside pl-5 text-xs mt-2 text-gray-600 dark:text-gray-400 space-y-1">
                    {data.aiHighlights.map((highlight, idx) => (
                        <li key={`pos-${idx}`}>{highlight}</li>
                    ))}
                </ul>
            </div>
            
            {/* Mocked areas for improvement for display contrast */}
            <hr className="dark:border-gray-700" />
            <div>
                <span className="text-sm font-medium text-red-500">
                    Focus Areas
                </span>
                <ul className="list-disc list-outside pl-5 text-xs mt-2 text-gray-600 dark:text-gray-400 space-y-1">
                    <li>Exam clarity still needs improvement.</li>
                    <li>Resource availability needs verification.</li>
                </ul>
            </div>
        </div>
    );
};


const SubjectProfessorPerformance: React.FC = () => {
    // State to track the currently selected subject (default to PSTJ)
    const [selectedSubject, setSelectedSubject] = useState<string>('PSTJ');

    // State to track the currently selected professor for the Insights Panel (default to the highest-rated professor in the subject list)
    const [selectedProfessorData, setSelectedProfessorData] = useState<ProfessorPerformance | undefined>(mockProfessorPerformance['PSTJ'][0]);

    // Get the data for the selected subject, falling back to a default object
    const professorList: ProfessorPerformance[] = mockProfessorPerformance[selectedSubject] || mockProfessorPerformance['DEFAULT'];
    
    // Ensure the selectedProfessorData is kept in sync when the subject changes
    React.useEffect(() => {
        // We ensure the selectedProfessorData is kept to the first professor in the new subject list
        if (professorList.length > 0) {
            setSelectedProfessorData(professorList[0]);
        }
    }, [selectedSubject]);


    return (
        <>
            <PageMeta
                title="Professor Performance | University Admin"
                description="Drilldown into professor performance for specific subjects."
            />
            <PageBreadcrumb pageTitle="Subject & Professor Analysis" />

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-white/[0.03] md:p-6 lg:col-span-3">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
                    <h4 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
                        Performance Drilldown
                    </h4>
                    <div className="flex flex-wrap items-center gap-2">
                        {/* Select Subject Filter */}
                        <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                            <SelectTrigger className="w-full sm:w-[180px] h-10 text-base">
                                <SelectValue placeholder="Select Subject" />
                            </SelectTrigger>
                            <SelectContent>
                                {mockSubjectChartData.subjects.map(subject => (
                                    <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {/* Date Range Filter */}
                        <DateRangeFilter />
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                    {/* Professor Performance Table (2/3 width) */}
                    <div className="xl:col-span-2 overflow-x-auto">
                        <h5 className="mb-3 text-lg font-medium text-gray-800 dark:text-white/90">
                            {selectedSubject} Performance by Professor
                        </h5>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="min-w-[150px]">Professor</TableHead>
                                    <TableHead className="min-w-[100px]">Sections</TableHead>
                                    <TableHead className="text-right min-w-[150px]">Avg. Sentiment</TableHead>
                                    <TableHead className="text-right min-w-[100px]">Trend</TableHead>
                                    <TableHead className="text-right min-w-[100px]">Feedback</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {professorList.map((data, index) => (
                                    <TableRow 
                                        key={index} 
                                        // This handles internal selection for the insights panel (click updates the side panel)
                                        onClick={() => setSelectedProfessorData(data)}
                                        className={`group cursor-pointer transition-colors ${
                                            selectedProfessorData?.professor === data.professor
                                            ? 'bg-gray-50 dark:bg-gray-800'
                                            : 'hover:bg-gray-100 dark:hover:bg-white/[0.05]'
                                        }`}
                                    >
                                        <TableCell className="font-medium flex justify-between items-center">
                                            {data.professor}
                                            {/* Visual Cue: "Click for more" icon/badge */}
                                            <Link 
                                                to={`/admin-professor-detail?name=${encodeURIComponent(data.professor)}`}
                                                onClick={(e) => e.stopPropagation()} // Stop row click handler from firing too
                                                className="text-xs text-brand-500 dark:text-brand-400 inline-flex items-center opacity-0 group-hover:opacity-100 transition-opacity"
                                            >
                                                Click for more
                                                <ArrowRightIcon className="w-4 h-4 ml-2 fill-current" />
                                            </Link>
                                        </TableCell>
                                        <TableCell>{data.sections.join(', ')}</TableCell>
                                        
                                        {/* Sentiment Score Column */}
                                        <TableCell className="text-right">
                                            <Badge variant={getSentimentVariant(data.avgSentiment)}>
                                                {data.avgSentiment.toFixed(1)} / 10
                                            </Badge>
                                        </TableCell>

                                        {/* Trend Sparkline Column */}
                                        <TableCell className="text-right">
                                            <TrendSparkline 
                                                data={{
                                                    currentSentiment: data.avgSentiment,
                                                    lastTermSentiment: data.lastTermSentiment,
                                                    history: data.history
                                                }}
                                            />
                                        </TableCell>
                                        
                                        {/* Feedback Count Column */}
                                        <TableCell className="text-right text-sm text-gray-600 dark:text-gray-400">
                                            {data.feedbackCount}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>

                    {/* AI Insights Panel (1/3 width) */}
                    <div className="xl:col-span-1 border-t xl:border-l xl:border-t-0 pt-4 xl:pt-0 xl:pl-6 border-gray-200 dark:border-gray-700">
                        <ProfessorInsightsPanel data={selectedProfessorData} subject={selectedSubject} />
                    </div>
                </div>
            </div>
        </>
    );
};

export default SubjectProfessorPerformance;
