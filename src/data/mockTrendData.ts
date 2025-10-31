// src/data/mockTrendData.ts

// Stores the raw data for all 4 pillars, plus feedback count
export const mockTrendData = {
  // X-axis labels
  semesters: ['Odd 2023', 'Even 2024', 'Summer 2024', 'Odd 2024', 'Even 2025'],
  
  // Weekly X-axis labels
  dates: ['Oct 1', 'Oct 8', 'Oct 15', 'Oct 22', 'Oct 29'],

  // Pillar Data
  clarity: {
    semesterData: [3.8, 3.9, 3.7, 4.0, 4.1],
    weeklyData: [4.3, 4.5, 4.1, 4.6, 4.7],
  },
  engagement: {
    semesterData: [3.5, 3.6, 3.4, 3.7, 3.8],
    weeklyData: [4.1, 4.2, 3.8, 4.1, 4.2],
  },
  organization: {
    semesterData: [4.0, 4.1, 3.9, 4.2, 4.2],
    weeklyData: [4.4, 4.6, 4.2, 4.7, 4.8],
  },
  support: {
    semesterData: [3.9, 4.0, 3.8, 4.1, 4.2],
    weeklyData: [4.2, 4.4, 4.0, 4.5, 4.6],
  },
  
  // Feedback Count Data
  feedbackCount: {
    weeklyData: [10, 12, 8, 14, 12],
  }
};
