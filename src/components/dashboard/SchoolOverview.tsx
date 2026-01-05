'use client';

import { useStore } from "@/store/useStore";
import { Building2, MapPin, Users, UserCheck, BookOpen } from "lucide-react";
import { StatsSummary } from "@/types";

interface SchoolOverviewProps {
    stats?: StatsSummary['overview'];
}

export function SchoolOverview({ stats }: SchoolOverviewProps) {
    const { schoolProfile } = useStore();

    if (!schoolProfile) return null;

    return (
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div className="space-y-2">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-blue-200 backdrop-blur-sm">
                    <Building2 className="h-3 w-3" />
                    <span>Premium Partner School</span>
                </div>
                <h1 className="text-4xl font-bold tracking-tight text-white lg:text-5xl">
                    {schoolProfile.name}
                </h1>
                <div className="flex items-center gap-2 text-blue-200">
                    <MapPin className="h-4 w-4" />
                    <span className="font-medium">{schoolProfile.address}</span>
                </div>
            </div>

            <div className="flex flex-wrap gap-6 pt-4">
                <div className="flex items-center gap-3 rounded-xl bg-white/10 px-5 py-3 backdrop-blur-md border border-white/10">
                    <div className="rounded-lg bg-primary/20 p-2 text-primary  ring-1 ring-white/20">
                        <Users className="h-5 w-5 text-white" />
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-white">{stats?.teachersOnboarded || 0}</p>
                        <p className="text-xs font-medium text-blue-200 uppercase tracking-wide">
                            Teachers Onboarded
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-white/10 px-5 py-3 backdrop-blur-md border border-white/10">
                    <div className="rounded-lg bg-emerald-500/20 p-2 text-emerald-400  ring-1 ring-white/20">
                        <UserCheck className="h-5 w-5 text-white" />
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-white">{stats?.activeTeachers || 0}</p>
                        <p className="text-xs font-medium text-blue-200 uppercase tracking-wide">
                            Active Teachers
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-white/10 px-5 py-3 backdrop-blur-md border border-white/10">
                    <div className="rounded-lg bg-amber-500/20 p-2 text-amber-400  ring-1 ring-white/20">
                        <BookOpen className="h-5 w-5 text-white" />
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-white">{stats?.coursesAssigned || 0}</p>
                        <p className="text-xs font-medium text-blue-200 uppercase tracking-wide">
                            Courses Assigned
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
