// src/pages/SubjectManagement.tsx

import React from 'react';
import PageBreadcrumb from '../components/common/PageBreadCrumb'; //
import PageMeta from '../components/common/PageMeta'; //
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

// Mock data for the subjects table
const subjectData = [
  {
    name: 'Introduction to AI',
    department: 'Computer Science',
    faculty: 'Dr. Evelyn Reed',
    sentiment: 9.1,
  },
  {
    name: 'Quantum Mechanics I',
    department: 'Physics',
    faculty: 'Prof. Samuel Grant',
    sentiment: 7.8,
  },
  {
    name: 'Modernist Poetry',
    department: 'Literature',
    faculty: 'Dr. Isabella Chen',
    sentiment: 9.5,
  },
  {
    name: 'The Roman Republic',
    department: 'History',
    faculty: 'Dr. Marcus Cole',
    sentiment: 6.5,
  },
  {
    name: 'Corporate Finance',
    department: 'Business',
    faculty: 'Prof. Anika Sharma',
    sentiment: 8.3,
  },
  {
    name: 'Data Structures',
    department: 'Computer Science',
    faculty: 'Dr. Evelyn Reed',
    sentiment: 8.7,
  },
  {
    name: 'Astrophysics',
    department: 'Physics',
    faculty: 'Prof. Samuel Grant',
    sentiment: 7.2,
  },
];

// Helper function to determine badge variant based on sentiment
const getSentimentVariant = (
  sentiment: number,
): 'default' | 'secondary' | 'destructive' => {
  if (sentiment >= 8.0) {
    return 'default';
  }
  if (sentiment >= 7.0) {
    return 'secondary';
  }
  return 'destructive';
};

const SubjectManagement: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Subject Management | University Admin"
        description="View and manage all university subjects and their analytics."
      />
      <PageBreadcrumb pageTitle="Subject Management" />

      {/* Use a shadcn/ui Card-like container */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-white/[0.03] lg:p-6">
        <h4 className="mb-6 text-xl font-semibold text-gray-800 dark:text-white/90">
          All Subjects
        </h4>

        {/* Use shadcn/ui Table */}
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="min-w-[200px]">Subject Name</TableHead>
              <TableHead className="min-w-[150px]">Department</TableHead>
              <TableHead className="min-w-[150px]">Lead Faculty</TableHead>
              <TableHead className="w-[120px]">Sentiment</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {subjectData.map((subject, key) => (
              <TableRow key={key}>
                <TableCell className="font-medium">{subject.name}</TableCell>
                <TableCell>{subject.department}</TableCell>
                <TableCell>{subject.faculty}</TableCell>
                <TableCell>
                  <Badge variant={getSentimentVariant(subject.sentiment)}>
                    {subject.sentiment.toFixed(1)}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
};

export default SubjectManagement;
