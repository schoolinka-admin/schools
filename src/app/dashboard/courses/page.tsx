'use client';

import { Search, Filter, Plus, Clock, Users, MoreVertical, Calendar, CheckCircle2, AlertCircle } from "lucide-react";
import { useState } from "react";
import { AssignCourseModal } from "@/components/AssignCourseModal";

export default function CoursesPage() {
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Mock Data
  const [courses, setCourses] = useState([
    {
        id: 1,
        title: "Modern Classroom Management",
        category: "Pedagogy",
        enrolled: 24,
        completion: 78,
        avgTime: "4h 30m",
        deadline: "Apr 15, 2024",
        color: "bg-emerald-500",
        completedCount: 12,
        inactiveCount: 2
    },
    {
        id: 2,
        title: "Digital Literacy for Educators",
        category: "Technology",
        enrolled: 42,
        completion: 45,
        avgTime: "6h 15m",
        deadline: "May 01, 2024",
        color: "bg-blue-500",
        completedCount: 8,
        inactiveCount: 5
    },
    {
        id: 3,
        title: "Inclusive Education Strategies",
        category: "Special Ed",
        enrolled: 18,
        completion: 92,
        avgTime: "3h 45m",
        deadline: "Mar 30, 2024",
        color: "bg-purple-500",
        completedCount: 15,
        inactiveCount: 0
    },
     {
        id: 4,
        title: "Assessment & Evaluation",
        category: "Pedagogy",
        enrolled: 30,
        completion: 12,
        avgTime: "2h 15m",
        deadline: "Jun 10, 2024",
        color: "bg-orange-500",
        completedCount: 0,
        inactiveCount: 8
    }
  ]);

  const mockTeachers = [
    { id: 1, name: "Sarah Johnson" },
    { id: 2, name: "Michael Chen" },
    { id: 3, name: "Jessica Williams" },
    { id: 4, name: "David Okon" },
    { id: 5, name: "Emily Davis" },
  ];

  const handleAssign = async (courseIds: number[], teacherIds: number[], deadline: string) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // In a real app, this would update the backend.
    // Here we'll just show an alert for demo purposes.
    alert(`Successfully assigned ${courseIds.length} course(s) to ${teacherIds.length} teacher(s) with deadline ${deadline}`);
  };

  const filteredCourses = courses.filter(c => c.title.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Courses</h1>
          <p className="text-gray-500 mt-1">Track enrollment and learning outcomes.</p>
        </div>
        <button 
            onClick={() => setIsAssignModalOpen(true)}
            className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-lg hover:bg-primary/90 transition-colors  font-medium"
        >
            <Plus className="h-4 w-4" />
            Assign Course
        </button>
      </div>

       <div className="flex gap-4 items-center bg-white p-4 rounded-2xl border border-gray-200 ">
        <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
                type="text"
                placeholder="Search courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm"
            />
        </div>
        <button className="flex items-center gap-2 text-gray-600 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 text-sm font-medium">
            <Filter className="h-4 w-4" />
            Filter
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredCourses.map((course) => (
            <div key={course.id} className="group flex flex-col bg-white rounded-2xl border border-gray-200  hover:shadow-lg hover:border-primary/20 transition-all duration-300">
                <div className="p-6 flex-1">
                    <div className="flex justify-between items-start mb-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold text-white ${course.color}`}>
                            {course.category}
                        </span>
                        <button className="text-gray-400 hover:text-gray-600">
                            <MoreVertical className="h-4 w-4" />
                        </button>
                    </div>
                    
                    <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-primary transition-colors line-clamp-2 min-h-14">{course.title}</h3>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                        <div className="flex items-center gap-1.5" title="Total Enrolled">
                            <Users className="h-4 w-4" />
                            <span>{course.enrolled}</span>
                        </div>
                        <div className="flex items-center gap-1.5" title="Average Time Spent">
                            <Clock className="h-4 w-4" />
                            <span>{course.avgTime}</span>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-600 font-medium">Completion Rate</span>
                            <span className="text-gray-900 font-bold">{course.completion}%</span>
                        </div>
                        <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                            <div
                                className={`h-full rounded-full transition-all duration-500 ${course.color}`}
                                style={{ width: `${course.completion}%` }}
                            />
                        </div>
                        
                        {/* Detailed Stats Row */}
                        <div className="flex justify-between items-center pt-2 text-xs">
                             <div className="flex items-center gap-1 text-emerald-600 font-medium bg-emerald-50 px-2 py-1 rounded">
                                <CheckCircle2 className="h-3 w-3" />
                                <span>{course.completedCount} Completed</span>
                             </div>
                             <div className="flex items-center gap-1 text-rose-600 font-medium bg-rose-50 px-2 py-1 rounded">
                                <AlertCircle className="h-3 w-3" />
                                <span>{course.inactiveCount} Inactive</span>
                             </div>
                        </div>
                    </div>
                </div>
                
                <div className="px-6 py-4 bg-gray-50/50 border-t border-gray-100 rounded-b-2xl flex justify-between items-center text-xs text-gray-500">
                     <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>Due {course.deadline}</span>
                     </div>
                     <button className="text-primary font-medium hover:underline">View Details</button>
                </div>
            </div>
        ))}
        
        {/* Add New Placeholder */}
        <button 
            onClick={() => setIsAssignModalOpen(true)}
            className="flex flex-col items-center justify-center p-6 rounded-2xl border-2 border-dashed border-gray-200 hover:border-primary/50 hover:bg-primary/5 transition-all gap-4 text-gray-400 hover:text-primary h-full min-h-[320px]"
        >
            <div className="h-12 w-12 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-white transition-colors">
                <Plus className="h-6 w-6" />
            </div>
            <span className="font-medium">Browse Course Catalog</span>
        </button>
      </div>

      <AssignCourseModal
        isOpen={isAssignModalOpen}
        onClose={() => setIsAssignModalOpen(false)}
        onAssign={handleAssign}
        courses={courses}
        teachers={mockTeachers}
      />
    </div>
  );
}
