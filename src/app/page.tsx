import { StatsCard } from "@/components/StatsCard";
import { Users, UserCheck, BookOpen, GraduationCap, Building2, MapPin, Calendar, Clock, BookMarked } from "lucide-react";

export default function Home() {
  return (
    <div className="space-y-8">
      {/* School Profile Overview Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-secondary text-white shadow-xl">
         {/* Background Decoration */}
         <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-white/5 blur-3xl"></div>
         <div className="absolute -left-20 -bottom-20 h-80 w-80 rounded-full bg-primary/20 blur-3xl"></div>
         
         <div className="relative z-10 grid gap-8 p-8 lg:grid-cols-12 lg:p-10">
            {/* Left: School Info */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
                <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-blue-200 backdrop-blur-sm">
                        <Building2 className="h-3 w-3" />
                        <span>Premium Partner School</span>
                    </div>
                    <h1 className="text-4xl font-bold tracking-tight text-white lg:text-5xl">
                        Springfield High School
                    </h1>
                    <div className="flex items-center gap-2 text-blue-200">
                        <MapPin className="h-4 w-4" />
                        <span className="font-medium">Lagos, Nigeria</span>
                    </div>
                </div>

                <div className="flex flex-wrap gap-6 pt-4">
                     <div className="flex items-center gap-3 rounded-xl bg-white/10 px-5 py-3 backdrop-blur-md border border-white/10">
                        <div className="rounded-lg bg-primary/20 p-2 text-primary shadow-sm ring-1 ring-white/20">
                            <Users className="h-5 w-5 text-white" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">48</p>
                            <p className="text-xs font-medium text-blue-200 uppercase tracking-wide">Teachers Onboarded</p>
                        </div>
                     </div>

                     <div className="flex items-center gap-3 rounded-xl bg-white/10 px-5 py-3 backdrop-blur-md border border-white/10">
                        <div className="rounded-lg bg-emerald-500/20 p-2 text-emerald-400 shadow-sm ring-1 ring-white/20">
                            <UserCheck className="h-5 w-5 text-white" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">36</p>
                            <p className="text-xs font-medium text-blue-200 uppercase tracking-wide">Active Teachers</p>
                        </div>
                     </div>

                     <div className="flex items-center gap-3 rounded-xl bg-white/10 px-5 py-3 backdrop-blur-md border border-white/10">
                        <div className="rounded-lg bg-amber-500/20 p-2 text-amber-400 shadow-sm ring-1 ring-white/20">
                            <BookOpen className="h-5 w-5 text-white" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">12</p>
                            <p className="text-xs font-medium text-blue-200 uppercase tracking-wide">Courses Assigned</p>
                        </div>
                     </div>
                </div>
            </div>

            {/* Right: Term Overview */}
            <div className="lg:col-span-5">
                <div className="h-full rounded-2xl bg-white/10 p-6 backdrop-blur-md border border-white/10">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-lg text-white flex items-center gap-2">
                            <Calendar className="h-5 w-5 text-primary" />
                            Term Overview
                        </h3>
                        <span className="text-xs font-semibold bg-primary text-white px-2 py-1 rounded">Term 1, 2024</span>
                    </div>
                    
                    <div className="space-y-6">
                         <div>
                            <div className="flex justify-between items-end mb-2">
                                <span className="text-sm text-blue-100">Term Progress</span>
                                <span className="text-xl font-bold text-white">50%</span>
                            </div>
                            <div className="h-2 w-full bg-black/20 rounded-full overflow-hidden">
                                <div className="h-full bg-primary w-1/2 rounded-full shadow-[0_0_10px_rgba(35,164,84,0.5)]"></div>
                            </div>
                            <p className="mt-2 text-xs text-blue-300">Jan 15 - Apr 12 • 45 days remaining</p>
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
         </div>
      </div>

      {/* Quick Stats Row (Optional Secondary Metrics) */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Learning Activities"
          value="1,248"
          icon={BookOpen}
          trend="+24%"
          trendUp={true}
          description="this month"
        />
        <StatsCard
          title="Assessments Taken"
          value="85"
          icon={GraduationCap}
          trend="+12%"
          trendUp={true}
          description="total submissions"
        />
         {/* ... other stats ... */}
      </div>

      {/* Content Grid */}
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main Chart Area (2/3 width) */}
        <div className="lg:col-span-2 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
            <div className="flex items-center justify-between mb-8">
                <h3 className="text-lg font-bold text-gray-900">Teacher Activity Trend</h3>
                <select className="text-sm border-gray-200 rounded-md text-gray-500 focus:ring-primary focus:border-primary">
                    <option>Last 30 Days</option>
                    <option>This Term</option>
                    <option>All Time</option>
                </select>
            </div>
            
            {/* Placeholder Chart */}
            <div className="h-80 flex items-end justify-between gap-2 px-4 pb-4 border-b border-gray-100 relative">
                 {/* Y-axis labels would go here */}
                 <div className="absolute left-0 top-0 bottom-8 w-px bg-gray-100"></div>
                 <div className="absolute bottom-0 left-0 right-0 h-px bg-gray-100"></div>
                 
                 {/* Fake Bars */}
                 {[40, 65, 45, 80, 55, 70, 60, 85, 90, 75, 65, 80].map((h, i) => (
                    <div key={i} className="w-full bg-primary/10 hover:bg-primary/20 transition-colors rounded-t-sm relative group" style={{ height: `${h}%` }}>
                        <div className="absolute bottom-0 inset-x-0 h-0 group-hover:h-full bg-primary/20 transition-all duration-300"></div>
                    </div>
                 ))}
            </div>
            <div className="flex justify-between mt-4 text-xs text-gray-400">
                <span>Week 1</span>
                <span>Week 4</span>
                <span>Week 8</span>
                <span>Week 12</span>
            </div>
        </div>

        {/* Side Panel (1/3 width) */}
        <div className="space-y-8">
             <div className="rounded-2xl bg-white border border-gray-200 p-6 shadow-sm">
                 <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-lg text-gray-900">TCAT Insights</h3>
                    <button className="text-sm text-primary font-medium hover:underline">View Report</button>
                 </div>
                 
                 <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500 mb-1">Avg. Competency</p>
                            <p className="text-xl font-bold text-secondary">3.2 <span className="text-sm font-normal text-gray-400">/ 5.0</span></p>
                        </div>
                        <div className="h-10 w-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
                            B2
                        </div>
                    </div>
                    
                    <div>
                        <p className="text-sm font-medium text-gray-700 mb-3">Top Strength</p>
                        <div className="w-full bg-gray-100 rounded-full h-2 mb-1">
                            <div className="bg-blue-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                        </div>
                        <p className="text-xs text-gray-500 flex justify-between">
                            <span>Classroom Management</span>
                            <span>85%</span>
                        </p>
                    </div>

                    <div>
                        <p className="text-sm font-medium text-gray-700 mb-3">Area for Growth</p>
                        <div className="w-full bg-gray-100 rounded-full h-2 mb-1">
                            <div className="bg-amber-500 h-2 rounded-full" style={{ width: '45%' }}></div>
                        </div>
                        <p className="text-xs text-gray-500 flex justify-between">
                            <span>Digital Literacy</span>
                            <span>45%</span>
                        </p>
                    </div>
                 </div>
            </div>
        </div>
      </div>
    </div>
  );
}
