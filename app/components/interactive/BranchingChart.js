'use client';

import { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const initialChartData = {
    datasets: [{
        label: 'main',
        data: [{x: 0, y: 1}, {x: 1, y: 1}],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
        yAxisID: 'y',
        tension: 0,
        fill: false
    }]
};

export default function BranchingChart() {
    const [chartData, setChartData] = useState(initialChartData);
    const [hasFeatureBranch, setHasFeatureBranch] = useState(false);
    const [isMerged, setIsMerged] = useState(false);

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: { display: false },
            y: { 
                beginAtZero: true,
                min: 0,
                max: 3,
                ticks: {
                    stepSize: 1,
                    callback: function(value) {
                        if (value === 1) return 'main';
                        if (value === 2) return 'feature';
                        return '';
                    }
                },
                grid: { display: false }
            }
        },
        plugins: {
            legend: { display: true },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        return `Commit ${context.raw.x}`;
                    }
                }
            }
        },
        elements: { point: { radius: 5, hoverRadius: 7 } }
    };

    const resetChart = () => {
        setChartData(initialChartData);
        setHasFeatureBranch(false);
        setIsMerged(false);
    };

    const addCommit = (branchName) => {
        setChartData(prevData => {
            const newData = JSON.parse(JSON.stringify(prevData));
            const branch = newData.datasets.find(ds => ds.label === branchName);
            if (!branch) return prevData;
            const lastCommit = branch.data[branch.data.length - 1];
            branch.data.push({ x: lastCommit.x + 1, y: lastCommit.y });
            return newData;
        });
    };

    const createBranch = () => {
        if (hasFeatureBranch) return;
        setChartData(prevData => {
            const newData = JSON.parse(JSON.stringify(prevData));
            const mainBranch = newData.datasets.find(ds => ds.label === 'main');
            const lastMainCommit = mainBranch.data[mainBranch.data.length - 1];
            newData.datasets.push({
                label: 'feature',
                data: [{x: lastMainCommit.x, y: 2}],
                borderColor: 'rgb(34, 197, 94)',
                backgroundColor: 'rgba(34, 197, 94, 0.5)',
                yAxisID: 'y',
                tension: 0,
                fill: false
            });
            return newData;
        });
        setHasFeatureBranch(true);
    };

    const mergeBranch = () => {
        if (!hasFeatureBranch || isMerged) return;
        setChartData(prevData => {
            const newData = JSON.parse(JSON.stringify(prevData));
            const mainBranch = newData.datasets.find(ds => ds.label === 'main');
            const featureBranch = newData.datasets.find(ds => ds.label === 'feature');
            const lastMainCommit = mainBranch.data[mainBranch.data.length-1];
            const lastFeatureCommit = featureBranch.data[featureBranch.data.length - 1];
            const mergeCommitX = Math.max(lastMainCommit.x, lastFeatureCommit.x) + 1;
            
            featureBranch.data.push({x: mergeCommitX, y: 1});
            mainBranch.data.push({x: mergeCommitX, y: 1});
            featureBranch.label = 'feature (merged)';
            return newData;
        });
        setIsMerged(true);
    };

    return (
        <>
            <div className="relative h-96 w-full max-w-3xl mx-auto">
                <Line data={chartData} options={options} />
            </div>
            <div className="flex justify-center flex-wrap gap-2 mt-4">
                <button className="bg-blue-600 text-white px-4 py-2 rounded-sm hover:bg-blue-700" onClick={() => addCommit('main')}>Commit to main</button>
                <button className="bg-green-700 text-white px-4 py-2 rounded-sm hover:bg-green-800 disabled:opacity-50" onClick={createBranch} disabled={hasFeatureBranch}>Create 'feature'</button>
                <button className="bg-green-700 text-white px-4 py-2 rounded-sm hover:bg-green-800 disabled:opacity-50" onClick={() => addCommit('feature')} disabled={!hasFeatureBranch || isMerged}>Commit to feature</button>
                <button className="bg-purple-600 text-white px-4 py-2 rounded-sm hover:bg-purple-700 disabled:opacity-50" onClick={mergeBranch} disabled={!hasFeatureBranch || isMerged}>Merge 'feature'</button>
                <button className="bg-gray-500 text-white px-4 py-2 rounded-sm hover:bg-gray-600" onClick={resetChart}>Reset</button>
            </div>
        </>
    );
}
