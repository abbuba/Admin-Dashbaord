// src/data/mockDashboardData.ts

// 1. Data for the 'Sentiment by Subject' bar chart
export const mockSubjectChartData = {
  subjects: ['PSTJ', 'DDCOA', 'DM', 'LSE', 'DTI', 'CONSULLING'],
  sentiments: [8.5, 7.2, 9.1, 6.8, 7.9, 8.1],
  responseCounts: [150, 120, 180, 95, 110, 135],
};

// 2. Data for the 'AI Summary Panel' on the main dashboard
export const mockSentimentReasons: {
  [key: string]: {
    sentiment: number;
    positive: string[];
    negative: string[];
  };
} = {
  PSTJ: {
    sentiment: 8.5,
    positive: ['Engaging lectures', 'Clear explanations', 'Fair grading'],
    negative: ['Pacing was a bit fast in the first half'],
  },
  LSE: {
    sentiment: 6.8,
    positive: [
      'Content is relevant to real-world history',
      'Discussion topics were good',
    ],
    negative: [
      'Lectures are dry and too theoretical',
      'The reading load is excessive',
      'Grading is unclear',
    ],
  },
  DEFAULT_AI_SUMMARY: { // Default for initial load
    sentiment: 8.0,
    positive: ['Overall scores are stable.', 'Highest sentiment subjects: DM, PSTJ.'],
    negative: ['LSE is the primary driver of negative feedback.'],
  }
};

// 3. Data for the 'Professor Analysis' page drilldown
export interface ProfessorPerformance {
  professor: string;
  sections: number[];
  avgSentiment: number;
  lastTermSentiment: number;
  history: number[];
  aiHighlights: string[];
  feedbackCount: number;
}

export const mockProfessorPerformance: {
  [key: string]: ProfessorPerformance[];
} = {
  PSTJ: [
    {
      professor: 'Dr. Evelyn Reed',
      sections: [1, 2],
      avgSentiment: 9.2,
      lastTermSentiment: 8.8,
      history: [8.5, 8.8, 9.0, 9.2],
      aiHighlights: [
        'Highly engaging presentation skills.',
        'Clear, structured notes.',
      ],
      feedbackCount: 75,
    },
    {
      professor: 'Prof. Samuel Grant',
      sections: [3, 4],
      avgSentiment: 7.8,
      lastTermSentiment: 8.3,
      history: [8.5, 8.3, 8.0, 7.8],
      aiHighlights: [
        'Needs to improve verbal clarity.',
        'Exams perceived as too subjective.',
      ],
      feedbackCount: 85,
    },
  ],
  DDCOA: [
    {
      professor: 'Dr. Isabella Chen',
      sections: [5, 6, 7],
      avgSentiment: 6.5,
      lastTermSentiment: 6.2,
      history: [6.0, 6.2, 6.4, 6.5],
      aiHighlights: [
        'Top issue: Lack of clear expectations on labs.',
        'Pacing too slow.',
      ],
      feedbackCount: 110,
    },
  ],
  DEFAULT: [
    {
      professor: 'No Data Available',
      sections: [0],
      avgSentiment: 5.0,
      lastTermSentiment: 5.0,
      history: [5.0, 5.0, 5.0, 5.0],
      aiHighlights: ['No performance data was found for this period.'],
      feedbackCount: 0,
    },
  ],
};

// 4. Data for the 4 Pillars on the 'Professor Detail' page
export const mockPillars = {
    clarity: {
        title: "1. Teaching & Clarity",
        score: 8.9,
        trend: 0.4,
        strengths: ['Clear concept breakdowns', 'Use of real-world examples'],
        weaknesses: ['More visual aids requested'],
        icon: 'ListIcon', // We'll map this to the icon component
        trendData: [8.2, 8.5, 8.4, 8.9],
        feedbackCountData: [40, 45, 42, 50], // NEW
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
        icon: 'ChatIcon',
        trendData: [8.0, 8.2, 8.2, 8.2],
        feedbackCountData: [30, 32, 35, 30], // NEW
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
        icon: 'TimeIcon',
        trendData: [8.5, 8.7, 9.0, 9.1],
        feedbackCountData: [50, 50, 52, 55], // NEW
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
        icon: 'UserCircleIcon',
        trendData: [8.1, 8.4, 8.5, 8.7],
        feedbackCountData: [20, 22, 25, 30], // NEW
        aiSuggestions: [
            "Suggestion: Add one additional 'virtual-only' office hour per week to increase availability.",
        ]
    },
};
