import React, { useState } from 'react'; // Import useState
import PageMeta from "../components/common/PageMeta";
import PageBreadcrumb from "../components/common/PageBreadCrumb";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import Badge from '../components/ui/badge/Badge'; 
import Select from '../components/form/Select';
import MultiSelect from '../components/form/MultiSelect';
import Input from '../components/form/input/InputField'; 

// --- Mock Data for Table ---
const feedbackData = [
  {
    id: "fb1",
    date: "2025-10-26",
    course: "Physics 101",
    category: "Teaching & Clarity",
    sentiment: "Positive",
    feedback: "The professor explains complex topics very clearly.",
  },
  {
    id: "fb2",
    date: "2025-10-25",
    course: "Physics 101",
    category: "Engagement",
    sentiment: "Negative",
    feedback: "The classes are a bit boring, not very interactive.",
  },
  {
    id: "fb3",
    date: "2025-10-25",
    course: "Calculus II",
    category: "Organization",
    sentiment: "Neutral",
    feedback: "Class started a few minutes late.",
  },
  {
    id: "fb4",
    date: "2025-10-24",
    course: "Calculus II",
    category: "Support",
    sentiment: "Positive",
    feedback: "Professor was extremely helpful during office hours.",
  },
  {
    id: "fb5",
    date: "2025-10-23",
    course: "Physics 101",
    category: "Clarity",
    sentiment: "Positive",
    feedback: "Loved the real-world examples.",
  },
];

// --- Mock Data for Filters ---
const semesterOptions = [
  { value: "sem1-2025", label: "Semester 1 (2025)" },
  { value: "sem2-2024", label: "Semester 2 (2024)" },
  { value: "sem1-2024", label: "Semester 1 (2024)" },
];

const courseOptions = [
  { value: "all", label: "All Courses" },
  { value: "phys-101", label: "Physics 101" },
  { value: "calc-2", label: "Calculus II" },
];

const categoryOptions = [
  { value: "clarity", text: "Teaching & Clarity" },
  { value: "engagement", text: "Engagement" },
  { value: "organization", text: "Organization" },
  { value: "support", text: "Support" },
];

type Sentiment = "Positive" | "Negative" | "Neutral";

export default function FeedbackDetails() {
  const [selectedSemester, setSelectedSemester] = useState("sem1-2025");
  const [selectedCourse, setSelectedCourse] = useState("all");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [searchText, setSearchText] = useState("");

  const filteredFeedback = feedbackData.filter(item => {
    const matchesSearch = item.feedback.toLowerCase().includes(searchText.toLowerCase());
    return matchesSearch;
  });

  const getSentimentColor = (sentiment: Sentiment): "success" | "error" | "warning" => {
    switch (sentiment) {
      case "Positive": return "success";
      case "Negative": return "error";
      case "Neutral": return "warning";
      default: return "warning";
    }
  };

  return (
    <>
      <PageMeta
        title="Feedback Details | Professor Dashboard"
        description="Detailed view of student feedback entries."
      />
      <PageBreadcrumb pageTitle="Feedback Details" />

      {/* --- Filter Bar --- */}
      <div className="mb-6 p-4 border rounded-2xl border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">Semester</label>
            <Select
              options={semesterOptions}
              defaultValue={selectedSemester}
              onChange={(value) => setSelectedSemester(value)}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">Course</label>
            <Select
              options={courseOptions}
              defaultValue={selectedCourse}
              onChange={(value) => setSelectedCourse(value)}
            />
          </div>
          <div className="md:col-span-2">
            <MultiSelect
              label="Categories"
              options={categoryOptions}
              value={selectedCategories}
              onChange={(values) => setSelectedCategories(values)}
              placeholder="Filter by category..."
            />
          </div>
        </div>
      </div>
      {/* --- End Filter Bar --- */}

      {/* --- Table Container --- */}
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
         <div className="p-4 border-b border-gray-100 dark:border-white/[0.05]">
            <Input 
              type="text"
              placeholder="Search in feedback text..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
         </div>
         <div className="max-w-full overflow-x-auto">
           <Table>
             <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
               <TableRow>
                 <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">Date</TableCell>
                 <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">Course</TableCell>
                 <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">Category</TableCell>
                 <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">Sentiment</TableCell>
                 <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400 min-w-[250px]">Feedback</TableCell>
               </TableRow>
             </TableHeader>
             <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
               {filteredFeedback.map((item) => (
                 <TableRow key={item.id}>
                   <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">{item.date}</TableCell>
                   <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">{item.course}</TableCell>
                   <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">{item.category}</TableCell>
                   <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                      <Badge size="sm" color={getSentimentColor(item.sentiment as Sentiment)}>
                         {item.sentiment}
                      </Badge>
                   </TableCell>
                   <TableCell className="px-4 py-3 text-gray-800 text-start text-theme-sm dark:text-white/90 font-medium">{item.feedback}</TableCell>
                 </TableRow>
               ))}
             </TableBody>
           </Table>
         </div>
      </div>
    </>
  );
}
