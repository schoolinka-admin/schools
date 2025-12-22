import { StatsCard } from "@/components/StatsCard";
import { GraduationCap, Award, BarChart3, Download, TrendingUp } from "lucide-react";

export default function TCATPage() {
  return (
    <div className="space-y-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">TCAT Insights</h1>
          <p className="text-gray-500 mt-1">Teacher Competency Assessment Tool analytics.</p>
        </div>
        <button className="flex items-center gap-2 border border-gray-200 bg-white text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors shadow-sm text-sm font-medium">
            <Download className="h-4 w-4" />
            Export Report
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        <StatsCard
          title="Assessed Staff"
          value="42/48"
          icon={GraduationCap}
          description="87.5% coverage"
          trend="+4"
          trendUp={true}
        />
        <StatsCard
          title="Avg. Competency"
          value="3.2"
          icon={Award}
          description="Level: Intermediate"
          trend="+0.2"
          trendUp={true}
        />
        <StatsCard
          title="Growth Rate"
          value="12%"
          icon={TrendingUp}
          description="vs previous assessment"
          trendUp={true}
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Competency Distribution */}
        <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-8">Competency Distribution</h3>
            <div className="space-y-6 relative">
                 {/* Simple Vertical Bar Chart simulation */}
                 <div className="flex items-end justify-between h-64 gap-4 px-4">
                    {[
                        { label: "Beginner", value: 10, color: "bg-rose-500" },
                        { label: "Intermediate", value: 40, color: "bg-amber-500" },
                        { label: "Advanced", value: 35, color: "bg-blue-500" },
                        { label: "Expert", value: 15, color: "bg-emerald-500" },
                    ].map((item) => (
                        <div key={item.label} className="w-full flex flex-col items-center gap-2 group">
                            <div className="relative w-full rounded-t-lg bg-gray-50 h-full flex items-end overflow-hidden">
                                <div 
                                    className={`w-full ${item.color} opacity-90 group-hover:opacity-100 transition-all duration-500 rounded-t-lg relative`} 
                                    style={{ height: `${item.value}%` }}
                                >
                                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs px-2 py-1 rounded">
                                        {item.value}%
                                    </div>
                                </div>
                            </div>
                            <span className="text-xs font-medium text-gray-500 text-center">{item.label}</span>
                        </div>
                    ))}
                 </div>
            </div>
        </div>

        {/* Recent Assessments Table */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h3 className="text-lg font-bold text-gray-900">Recent Assessments</h3>
                <button className="text-sm text-primary font-medium hover:underline">View All</button>
            </div>
            
             <div className="flex-1 overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="bg-gray-50/50">
                        <tr>
                            <th className="px-6 py-3 font-medium text-gray-500">Teacher</th>
                            <th className="px-6 py-3 font-medium text-gray-500">Date</th>
                            <th className="px-6 py-3 font-medium text-gray-500">Level</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {[
                            { name: "Sarah Johnson", date: "Mar 12, 2024", level: "Advanced", color: "blue" },
                            { name: "Michael Chen", date: "Mar 10, 2024", level: "Intermediate", color: "amber" },
                            { name: "David Okon", date: "Mar 08, 2024", level: "Expert", color: "emerald" },
                            { name: "Jessica Williams", date: "Mar 05, 2024", level: "Intermediate", color: "amber" },
                            { name: "Emily Davis", date: "Feb 28, 2024", level: "Beginner", color: "rose" },
                        ].map((row, i) => (
                            <tr key={i} className="hover:bg-gray-50/50">
                                <td className="px-6 py-4 font-medium text-gray-900">{row.name}</td>
                                <td className="px-6 py-4 text-gray-500">{row.date}</td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-${row.color}-50 text-${row.color}-700 border border-${row.color}-100`}>
                                        {row.level}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
             </div>
        </div>
      </div>
    </div>
  );
}
