'use client';

import { StatsCard } from "@/components/StatsCard";
import { BookOpen, GraduationCap } from "lucide-react";
import { SchoolOverview } from "@/components/dashboard/SchoolOverview";
import { TermOverview } from "@/components/dashboard/TermOverview";
import { useEffect, useState } from "react";
import { api } from "@/services/api";
import { StatsSummary, ActivityTrend, TCATSummary } from "@/types";

export default function Home() {
    const [stats, setStats] = useState<StatsSummary | null>(null);
    const [activity, setActivity] = useState<ActivityTrend | null>(null);
    const [tcat, setTcat] = useState<TCATSummary | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [statsData, activityData, tcatData] = await Promise.all([
                    api.school.stats.summary(),
                    api.school.stats.activity(),
                    api.school.tcat.summary()
                ]);
                setStats(statsData);
                setActivity(activityData);
                setTcat(tcatData);
            } catch (error) {
                console.error("Failed to fetch dashboard data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    // Helper to calculate bar height percentage
    const getBarHeight = (value: number) => {
        if (!activity) return 0;
        const max = Math.max(...activity.data);
        return max === 0 ? 0 : (value / max) * 100;
    };

    return (
        <div className="space-y-8">
            {/* School Profile Overview Hero */}
            <div className="relative overflow-hidden rounded-3xl bg-secondary text-white shadow-xl">
                {/* Background Decoration */}
                <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-white/5 blur-3xl"></div>
                <div className="absolute -left-20 -bottom-20 h-80 w-80 rounded-full bg-primary/20 blur-3xl"></div>

                <div className="relative z-10 grid gap-8 p-8 lg:grid-cols-12 lg:p-10">
                    {/* Left: School Info */}
                    <SchoolOverview stats={stats?.overview} />

                    {/* Right: Term Overview */}
                    <TermOverview />
                </div>
            </div>

            {/* Quick Stats Row */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <StatsCard
                    title="Learning Activities"
                    value={stats?.learningActivities.value.toLocaleString() || "0"}
                    icon={BookOpen}
                    trend={`${stats?.learningActivities.trend}%`}
                    trendUp={stats?.learningActivities.isPositive}
                    description="this month"
                />
                <StatsCard
                    title="Assessments Taken"
                    value={stats?.assessmentsTaken.value.toLocaleString() || "0"}
                    icon={GraduationCap}
                    trend={`${stats?.assessmentsTaken.trend}%`}
                    trendUp={stats?.assessmentsTaken.isPositive}
                    description="total submissions"
                />
                {/* ... other stats ... */}
            </div>

            {/* Content Grid */}
            <div className="grid gap-8 lg:grid-cols-3">
                {/* Main Chart Area (2/3 width) */}
                <div className="lg:col-span-2 rounded-2xl border border-gray-200 bg-white p-8 ">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-lg font-bold text-gray-900">Teacher Activity Trend</h3>
                        <select className="text-sm border-gray-200 rounded-md text-gray-500 focus:ring-primary focus:border-primary">
                            <option>Last 30 Days</option>
                            <option>This Term</option>
                            <option>All Time</option>
                        </select>
                    </div>

                    {/* Chart */}
                    <div className="h-80 flex items-end justify-between gap-2 px-4 pb-4 border-b border-gray-100 relative">
                        <div className="absolute left-0 top-0 bottom-8 w-px bg-gray-100"></div>
                        <div className="absolute bottom-0 left-0 right-0 h-px bg-gray-100"></div>

                        {activity?.data.map((h, i) => (
                            <div key={i} className="w-full bg-primary/10 hover:bg-primary/20 transition-colors rounded-t-sm relative group" style={{ height: `${getBarHeight(h)}%` }}>
                                <div className="absolute bottom-0 inset-x-0 h-0 group-hover:h-full bg-primary/20 transition-all duration-300"></div>
                                {/* Tooltip */}
                                <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded transition-opacity">
                                    {h}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-4 text-xs text-gray-400">
                        {/* Display a subset of labels or first/last */}
                        {activity?.labels.map((label, i) => (
                            (i % 3 === 0) && <span key={i}>{label}</span>
                        ))}
                    </div>
                </div>

                {/* Side Panel (1/3 width) */}
                <div className="space-y-8">
                    <div className="rounded-2xl bg-white border border-gray-200 p-6 ">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-bold text-lg text-gray-900">TCAT Insights</h3>
                            <button className="text-sm text-primary font-medium hover:underline">View Report</button>
                        </div>

                        {tcat && (
                            <div className="space-y-4">
                                <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1">Avg. Competency</p>
                                        <p className="text-xl font-bold text-secondary">{tcat.averageCompetency.score} <span className="text-sm font-normal text-gray-400">/ {tcat.averageCompetency.maxScore}</span></p>
                                    </div>
                                    <div className="h-10 w-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
                                        {tcat.averageCompetency.level}
                                    </div>
                                </div>

                                <div>
                                    <p className="text-sm font-medium text-gray-700 mb-3">Top Strength</p>
                                    <div className="w-full bg-gray-100 rounded-full h-2 mb-1">
                                        <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${tcat.topStrength.score}%` }}></div>
                                    </div>
                                    <p className="text-xs text-gray-500 flex justify-between">
                                        <span>{tcat.topStrength.category}</span>
                                        <span>{tcat.topStrength.score}%</span>
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm font-medium text-gray-700 mb-3">Area for Growth</p>
                                    <div className="w-full bg-gray-100 rounded-full h-2 mb-1">
                                        <div className="bg-amber-500 h-2 rounded-full" style={{ width: `${tcat.areaForGrowth.score}%` }}></div>
                                    </div>
                                    <p className="text-xs text-gray-500 flex justify-between">
                                        <span>{tcat.areaForGrowth.category}</span>
                                        <span>{tcat.areaForGrowth.score}%</span>
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

