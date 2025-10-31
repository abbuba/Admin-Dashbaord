// src/pages/FacultyManagement.tsx

import React from 'react';
import PageBreadcrumb from '../components/common/PageBreadCrumb'; //

// === NEW CODE START ===
// Import shadcn/ui components
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'; //
import { Badge } from '@/components/ui/badge'; //
// === NEW CODE END ===

// Mock data for the table
const facultyData = [
  {
    name: 'Dr. Evelyn Reed',
    department: 'Computer Science',
    sentiment: 8.9,
  },
  {
    name: 'Prof. Samuel Grant',
    department: 'Physics',
    sentiment: 7.5,
  },
  {
    name: 'Dr. Isabella Chen',
    department: 'Literature',
    sentiment: 9.2,
  },
  {
    name: 'Dr. Marcus Cole',
    department: 'History',
    sentiment: 6.8,
  },
  {
    name: 'Prof. Anika Sharma',
    department: 'Business',
    sentiment: 8.1,
  },
];

// Helper function to determine badge variant based on sentiment
const getSentimentVariant = (
  sentiment: number,
): 'default' | 'secondary' | 'destructive' => {
  if (sentiment >= 8.0) {
    return 'default'; // default is green-ish in shadcn
  }
  if (sentiment >= 7.0) {
    return 'secondary'; // secondary is gray-ish
  }
  return 'destructive'; // destructive is red
};

const FacultyManagement: React.FC = () => {
  return (
    <>
      <PageBreadcrumb pageTitle="Faculty Management" /> {/* */}

      {/* === NEW CODE START === */}
      {/* Use a shadcn/ui Card-like container */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-white/[0.03] lg:p-6">
        <h4 className="mb-6 text-xl font-semibold text-gray-800 dark:text-white/90">
          All Faculty Members
        </h4>

        {/* Use shadcn/ui Table */}
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="min-w-[220px]">Faculty Name</TableHead>
              <TableHead className="min-w-[150px]">Department</TableHead>
              <TableHead className="w-[120px]">Avg. Sentiment</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {facultyData.map((faculty, key) => (
              <TableRow key={key}>
                <TableCell className="font-medium">{faculty.name}</TableCell>
                <TableCell>{faculty.department}</TableCell>
                <TableCell>
                  <Badge variant={getSentimentVariant(faculty.sentiment)}>
                    {faculty.sentiment.toFixed(1)}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      {/* === NEW CODE END === */}
    </>
  );
};

export default FacultyManagement;
