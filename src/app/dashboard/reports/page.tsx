'use client';

import { Download, FileText, Users, BookOpen, GraduationCap, TrendingUp, FileSpreadsheet, File, Calendar, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

export default function ReportsPage() {
  const [exporting, setExporting] = useState<string | null>(null);
  const [selectedDateRange, setSelectedDateRange] = useState<'current-term' | 'last-term' | 'custom'>('current-term');

  const handleExport = async (reportType: string, format: 'csv' | 'pdf') => {
    setExporting(`${reportType}-${format}`);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // In a real app, this would trigger a download
    // For now, we'll simulate it
    const link = document.createElement('a');
    link.href = `#`; // In real app, this would be the blob URL
    link.download = `${reportType}-${new Date().toISOString().split('T')[0]}.${format}`;
    // link.click(); // Uncomment when you have actual file generation
    
    alert(`Exporting ${reportType.replace('-', ' ')} as ${format.toUpperCase()}...`);
    
    setExporting(null);
  };

  const reports = [
    {
      id: 'teacher-list',
      title: 'Teacher List',
      description: 'Complete list of all teachers with contact information, enrollment status, and assigned courses.',
      icon: Users,
      color: 'bg-blue-500',
      stats: '48 teachers',
      includes: ['Name & Email', 'Enrollment Status', 'Assigned Courses', 'Last Active Date']
    },
    {
      id: 'teacher-progression',
      title: 'Teacher Learning Progression',
      description: 'Detailed report showing each teacher\'s course progress, completion rates, learning activities, and time spent.',
      icon: TrendingUp,
      color: 'bg-emerald-500',
      stats: '36 active learners',
      includes: ['Course Progress', 'Completion Rates', 'Learning Activities', 'Time Spent Analysis']
    },
    {
      id: 'course-progression',
      title: 'Course Progression Report',
      description: 'Comprehensive overview of all courses including enrollment, completion rates, average time spent, and teacher engagement.',
      icon: BookOpen,
      color: 'bg-purple-500',
      stats: '12 active courses',
      includes: ['Enrollment Stats', 'Completion Rates', 'Average Time Spent', 'Teacher Engagement']
    },
    {
      id: 'tcat-report',
      title: 'TCAT Basic Report',
      description: 'Teacher Competency Assessment Tool results with competency levels, distribution analysis, and growth trends.',
      icon: GraduationCap,
      color: 'bg-amber-500',
      stats: '42 assessments',
      includes: ['Competency Levels', 'Distribution Analysis', 'Growth Trends', 'Assessment Dates']
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Data Export</h1>
          <p className="text-gray-500 mt-1">Download reports for school records and government reporting.</p>
        </div>
        
        {/* Date Range Selector */}
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2 ">
          <Calendar className="h-4 w-4 text-gray-400" />
          <select 
            value={selectedDateRange}
            onChange={(e) => setSelectedDateRange(e.target.value as any)}
            className="text-sm font-medium text-gray-700 border-0 focus:ring-0 focus:outline-none cursor-pointer"
          >
            <option value="current-term">Current Term</option>
            <option value="last-term">Last Term</option>
            <option value="custom">Custom Range</option>
          </select>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {reports.map((report) => {
          const Icon = report.icon;
          const isExporting = exporting?.startsWith(report.id);
          
          return (
            <div key={report.id} className="bg-white rounded-2xl border border-gray-200  overflow-hidden hover:shadow-md transition-all">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`${report.color} p-3 rounded-xl text-white `}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-gray-900">{report.title}</h3>
                      <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3" />
                        {report.stats}
                      </p>
                    </div>
                  </div>
                </div>
                
                <p className="text-sm text-gray-600 mb-4">{report.description}</p>

                {/* Report Includes */}
                <div className="mb-6 p-3 bg-gray-50 rounded-lg border border-gray-100">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Report Includes:</p>
                  <ul className="space-y-1">
                    {report.includes.map((item, idx) => (
                      <li key={idx} className="text-xs text-gray-600 flex items-center gap-2">
                        <div className="h-1 w-1 rounded-full bg-primary"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => handleExport(report.id, 'csv')}
                    disabled={isExporting}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all ${
                      isExporting && exporting === `${report.id}-csv`
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-gray-50 text-gray-700 hover:bg-gray-100 hover:'
                    }`}
                  >
                    {isExporting && exporting === `${report.id}-csv` ? (
                      <>
                        <div className="h-4 w-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                        <span>Exporting...</span>
                      </>
                    ) : (
                      <>
                        <FileSpreadsheet className="h-4 w-4" />
                        <span>Export CSV</span>
                      </>
                    )}
                  </button>
                  
                  <button
                    onClick={() => handleExport(report.id, 'pdf')}
                    disabled={isExporting}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all ${
                      isExporting && exporting === `${report.id}-pdf`
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-primary text-white hover:bg-primary/90 hover:shadow-md'
                    }`}
                  >
                    {isExporting && exporting === `${report.id}-pdf` ? (
                      <>
                        <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Exporting...</span>
                      </>
                    ) : (
                      <>
                        <FileText className="h-4 w-4" />
                        <span>Export PDF</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Export Guidelines & Info */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="bg-white rounded-2xl border border-gray-200  p-6">
          <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
            <File className="h-5 w-5 text-gray-400" />
            Export Formats
          </h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="mt-1 p-1.5 bg-blue-50 rounded">
                <FileSpreadsheet className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">CSV Format</p>
                <p className="text-xs text-gray-600 mt-0.5">Best for data analysis in Excel or Google Sheets. Includes raw data with all columns and is ideal for further processing.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="mt-1 p-1.5 bg-primary/10 rounded">
                <FileText className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">PDF Format</p>
                <p className="text-xs text-gray-600 mt-0.5">Formatted reports suitable for printing and official documentation. Includes charts, visualizations, and professional layouts.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200  p-6">
          <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-gray-400" />
            Important Notes
          </h3>
          <div className="space-y-3 text-sm text-gray-600">
            <div className="flex items-start gap-3">
              <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0"></div>
              <p><strong className="text-gray-900">Data Privacy:</strong> All exports are generated on-demand and include only data your school has access to.</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0"></div>
              <p><strong className="text-gray-900">File Retention:</strong> Exported files are not stored on our servers. Download and save them securely.</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0"></div>
              <p><strong className="text-gray-900">Government Reporting:</strong> PDF reports are formatted to meet standard educational reporting requirements.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
