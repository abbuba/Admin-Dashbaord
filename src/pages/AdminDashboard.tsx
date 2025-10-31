// src/pages/AdminDashboard.tsx

import React from 'react';
import PageBreadcrumb from '../components/common/PageBreadCrumb'; //
import PageMeta from '../components/common/PageMeta'; //
import { Badge } from '@/components/ui/badge';

// === NEW CODE START ===
// Import new icons for the summary row
import {
  ArrowUpIcon,
  // ArrowDownIcon, // Removed
  // ChatIcon,       // Removed
  CheckCircleIcon,
  ListIcon,
  ShootingStarIcon,
} from '../icons'; //
// === NEW CODE END ===

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import SentimentBySubjectChart from '../components/charts/admin/SentimentBySubjectChart';
import SentimentOverTimeChart from '../components/charts/admin/SentimentOverTimeChart';
import { DateRangeFilter } from '../components/common/DateRangeFilter';

// === NEW CODE START ===
// Import the new SparklineChart component
import SparklineChart from '../components/charts/admin/SparklineChart';

// Mock data for sparklines
const sentimentSparkline = [{ data: [4.1, 4.0, 4.2, 4.3, 4.2, 4.4, 4.3] }];
const feedbackSparkline = [{ data: [30, 32, 35, 38, 34, 40, 45] }];
const engagementSparkline = [{ data: [55, 56, 58, 57, 59, 60, 61] }];
// === NEW CODE END ===

// Filter for the top cards and the AI Summary card
const CardFilter: React.FC = () => (
  <Select defaultValue="all">
    <SelectTrigger className="w-full sm:w-[130px] h-8 text-xs">
      <SelectValue placeholder="Filter by Subject" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="all">All Subjects</SelectItem>
      <SelectItem value="pstj">PSTJ</SelectItem>
      <SelectItem value="dm">DM</SelectItem>
      <SelectItem value="dti">DTI</SelectItem>
      <SelectItem value="lse">LSE</SelectItem>
    </SelectContent>
  </Select>
);

const AdminDashboard: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Admin Dashboard | University Admin"
        description="University Admin Dashboard for Faculty Analytics"
      />
      <div className="mb-6">
        <PageBreadcrumb pageTitle="Admin Dashboard" />
      </div>

      {/* */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-6">
        {/* Card 1: Overall Sentiment */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-100 dark:bg-green-500/20">
                <CheckCircleIcon className="text-green-600 dark:text-green-400" />
              </div>
              <span className="font-semibold text-gray-700 dark:text-gray-300">
                Overall Sentiment
              </span>
            </div>
            <CardFilter />
          </div>
          <div className="mt-5 flex items-end justify-between gap-4">
            <div>
              <h4 className="text-3xl font-bold text-gray-800 dark:text-white/90">
                4.40 / 5.0
              </h4>
              <div className="mt-2 flex items-center gap-2">
                <Badge
                  variant="default"
                  className="bg-green-100 text-green-700"
                >
                  <ArrowUpIcon className="h-4 w-4" /> +2.3%
                </Badge>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  from last week
                </span>
              </div>
            </div>
            {/* === NEW CODE START === (Sparkline) */}
            <div className="w-1/2 max-w-[120px]">
              <SparklineChart series={sentimentSparkline} color="#10B981" />
            </div>
            {/* === NEW CODE END === */}
          </div>
        </div>

        {/* Card 2: Total Feedback */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-500/20">
                <ListIcon className="text-blue-600 dark:text-blue-400" />
              </div>
              <span className="font-semibold text-gray-700 dark:text-gray-300">
                Total Feedback
              </span>
            </div>
            <CardFilter />
          </div>
          <div className="mt-5 flex items-end justify-between gap-4">
            <div>
              <h4 className="text-3xl font-bold text-gray-800 dark:text-white/90">
                45
              </h4>
              <div className="mt-2 flex items-center gap-2">
                <Badge
                  variant="default"
                  className="bg-green-100 text-green-700"
                >
                  +25 this week
                </Badge>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  trend improving
                </span>
              </div>
            </div>
            {/* === NEW CODE START === (Sparkline) */}
            <div className="w-1/2 max-w-[120px]">
              <SparklineChart series={feedbackSparkline} color="#10B981" />
            </div>
            {/* === NEW CODE END === */}
          </div>
        </div>

        {/* Card 3: Student Engagement */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-yellow-100 dark:bg-yellow-500/20">
                <ShootingStarIcon className="text-yellow-600 dark:text-yellow-400" />
              </div>
              <span className="font-semibold text-gray-700 dark:text-gray-300">
                Student Engagement
              </span>
            </div>
            <CardFilter />
          </div>
          <div className="mt-5 flex items-end justify-between gap-4">
            <div>
              <h4 className="text-3xl font-bold text-gray-800 dark:text-white/90">
                61 / 100
              </h4>
              <div className="mt-2 flex items-center gap-2">
                <Badge
                  variant="default"
                  className="bg-yellow-100 text-yellow-700"
                >
                  <ArrowUpIcon className="h-4 w-4" /> +3.2%
                </Badge>
              </div>
            </div>
            {/* === NEW CODE START === (Sparkline) */}
            <div className="w-1/2 max-w-[120px]">
              <SparklineChart series={engagementSparkline} color="#F59E0B" />
            </div>
            {/* === NEW CODE END === */}
          </div>
          <div className="mt-4 space-y-1 text-sm text-gray-500 dark:text-gray-400">
            <p>
              Participation:{' '}
              <span className="font-medium text-gray-700 dark:text-gray-300">
                30%
              </span>
            </p>
            <p>
              Comment Depth:{' '}
              <span className="font-medium text-gray-700 dark:text-gray-300">
                67%
              </span>
            </p>
          </div>
        </div>
      </div>
      {/* */}

      {/* === "At a Glance" Summary Row REMOVED === */}

      {/* */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3 md:mt-6 md:gap-6 2xl:mt-7.5 2xl:gap-7.5">
        {/* Bar Chart - Sentiment by Subject */}
        <div className="rounded-2xl border border-gray-20E0 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6 lg:col-span-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
            <h4 className="text-lg font-semibold text-gray-800 dark:text-white/90">
              Sentiment by Subject
            </h4>
            <div className="flex flex-col sm:flex-row gap-2">
              <DateRangeFilter />
            </div>
          </div>

          <div>
            <SentimentBySubjectChart />
          </div>
        </div>

        {/* Card for AI Summary Panel */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">

          <div className="flex items-center justify-between gap-3 mb-4">
            <h4 className="text-lg font-semibold text-gray-800 dark:text-white/90">
              AI Summary Panel
            </h4>
            <CardFilter />
          </div>

          {/* Mock Insights for "LSE" */}
          <div className="space-y-4">
            <div>
              <span className="text-sm font-medium text-green-500">
                Key Positive Themes
              </span>
              <ul className="list-disc list-outside pl-5 text-xs mt-2 text-gray-600 dark:text-gray-400 space-y-1">
                <li>
                  Content Relevance: Students appreciate the connection to
                  real-world history.
                </li>
                <li>
                  Discussion Topics: In-class debates were mentioned positively.
                </li>
                <li className="italic text-gray-500 dark:text-gray-400">
                  AI analysis indicates general satisfaction with course
                  materials.
                </li>
              </ul>
            </div>
            <hr className="dark:border-gray-700" />
            <div>
              <span className="text-sm font-medium text-red-500">
                Top Areas for Improvement
              </span>
              <ul className="list-disc list-outside pl-5 text-xs mt-2 text-gray-600 dark:text-gray-400 space-y-1">
                <li>
                  Lecture Style: Several comments mention lectures being "dry"
                  or "too theoretical".
                </li>
                <li>
                  Reading Load: Feedback suggests the volume of reading might
                  be excessive.
                </li>
                <li>
                  Grading Clarity: Some students expressed confusion about
                  grading criteria.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Line Chart - Sentiment Over Time */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6 lg:col-span-3">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h4 className="text-lg font-semibold text-gray-800 dark:text-white/90">
              University Sentiment Over Time
            </h4>
            <DateRangeFilter />
          </div>
          <div>
            <SentimentOverTimeChart />
          </div>
        </div>
      </div>
      {/* */}
    </>
  );
};

export default AdminDashboard;
