// src/components/admin/ProfessorSubjectTrendChart.tsx

import React from 'react';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';

interface ProfessorSubjectTrendChartProps {
    data: {
        subjects: string[];
        scores: number[];
        overallAvg: number;
    }
}

const ProfessorSubjectTrendChart: React.FC<ProfessorSubjectTrendChartProps> = ({ data }) => {
    
    // Determine the color based on whether the professor's current score is generally good (mocked > 8.0)
    const lineColor = data.overallAvg >= 8.0 ? '#10B981' : '#F59E0B'; // Green for Good, Amber/Yellow otherwise

    const options: ApexOptions = {
        chart: {
            type: 'line',
            height: 250,
            toolbar: { show: false },
            zoom: { enabled: false },
        },
        stroke: {
            curve: 'smooth',
            width: 3,
        },
        colors: [lineColor],
        markers: {
            size: 5,
            strokeColors: '#fff',
            strokeWidth: 2,
            hover: { size: 7 }
        },
        xaxis: {
            categories: data.subjects,
            title: { text: 'Subjects Taught This Term' },
            labels: { rotate: -45, rotateAlways: true }
        },
        yaxis: {
            min: 5,
            max: 10,
            tickAmount: 5,
            title: { text: 'Sentiment Score ( / 10)' }
        },
        grid: {
            borderColor: '#e0e0e0',
            yaxis: { lines: { show: true } }
        },
        tooltip: {
            y: {
                formatter: (val) => `${val.toFixed(1)} / 10`
            }
        },
        annotations: {
            // Add a horizontal line for the overall average sentiment for visual comparison
            yaxis: [{
                y: data.overallAvg,
                borderColor: '#6366F1',
                borderWidth: 2,
                strokeDashArray: 5,
                label: {
                    borderColor: '#6366F1',
                    style: {
                        color: '#fff',
                        background: '#6366F1',
                    },
                    text: `Overall Avg: ${data.overallAvg.toFixed(1)}`,
                }
            }]
        }
    };

    const series = [
        {
            name: "Score",
            data: data.scores
        }
    ];

    return (
        <div className="w-full">
            <h5 className="text-lg font-semibold text-gray-800 dark:text-white/90 mb-4">
                Score Distribution Across All Subjects
            </h5>
            <Chart options={options} series={series} type="line" height={250} />
        </div>
    );
};

export default ProfessorSubjectTrendChart;
