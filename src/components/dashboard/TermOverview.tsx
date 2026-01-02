'use client';

import { useStore } from "@/store/useStore";

import { Calendar, Clock, BookMarked } from "lucide-react";
import { useEffect, useState } from "react";

export function TermOverview() {
    const { currentTerm } = useStore();

    const [progress, setProgress] = useState(0);
    const [daysRemaining, setDaysRemaining] = useState(0);

    useEffect(() => {
        if (currentTerm && currentTerm.startDate && currentTerm.endDate) {
            const start = new Date(currentTerm.startDate).getTime();
            const end = new Date(currentTerm.endDate).getTime();
            const now = new Date().getTime();

            if (now < start) {
                setProgress(0);
                setDaysRemaining(Math.ceil((end - start) / (1000 * 60 * 60 * 24)));
            } else if (now > end) {
                setProgress(100);
                setDaysRemaining(0);
            } else {
                const total = end - start;
                const current = now - start;
                setProgress(Math.round((current / total) * 100));
                setDaysRemaining(Math.ceil((end - now) / (1000 * 60 * 60 * 24)));
            }
        }
    }, [currentTerm]);

    if (!currentTerm) return null;

    return (
        <div className="lg:col-span-5">
            <div className="h-full rounded-2xl bg-white/10 p-6 backdrop-blur-md border border-white/10">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-lg text-white flex items-center gap-2">
                        <Calendar className="h-5 w-5 text-primary" />
                        Term Overview
                    </h3>
                    <span className="text-xs font-semibold bg-primary text-white px-2 py-1 rounded">
                        {currentTerm.name}, {currentTerm.year}
                    </span>
                </div>

                <div className="space-y-6">
                    <div>
                        <div className="flex justify-between items-end mb-2">
                            <span className="text-sm text-blue-100">Term Progress</span>
                            <span className="text-xl font-bold text-white">{progress}%</span>
                        </div>
                        <div className="h-2 w-full bg-black/20 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-primary rounded-full shadow-[0_0_10px_rgba(35,164,84,0.5)] transition-all duration-1000"
                                style={{ width: `${progress}%` }}
                            ></div>
                        </div>
                        <p className="mt-2 text-xs text-blue-300">
                            {/* Format dates nicely */}
                            {new Date(currentTerm.startDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                            {' '}-{' '}
                            {new Date(currentTerm.endDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                            {' '}• {daysRemaining} days remaining
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="rounded-xl bg-black/20 p-4">
                            <div className="flex items-center gap-2 text-blue-200 mb-2">
                                <Clock className="h-4 w-4" />
                                <span className="text-xs font-medium">Avg. Time Spent</span>
                            </div>
                            <p className="text-xl font-bold text-white">12h 30m</p>
                        </div>
                        <div className="rounded-xl bg-black/20 p-4">
                            <div className="flex items-center gap-2 text-blue-200 mb-2">
                                <BookMarked className="h-4 w-4" />
                                <span className="text-xs font-medium">Completion Rate</span>
                            </div>
                            <p className="text-xl font-bold text-white">68%</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
