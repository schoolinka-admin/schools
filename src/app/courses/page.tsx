import { Search, Filter, Plus, Clock, Users, MoreVertical, Calendar } from "lucide-react";

export default function CoursesPage() {
  const courses = [
    {
        id: 1,
        title: "Modern Classroom Management",
        category: "Pedagogy",
        enrolled: 24,
        completion: 78,
        avgTime: "4h 30m",
        deadline: "Apr 15, 2024",
        color: "bg-emerald-500"
    },
    {
        id: 2,
        title: "Digital Literacy for Educators",
        category: "Technology",
        enrolled: 42,
        completion: 45,
        avgTime: "6h 15m",
        deadline: "May 01, 2024",
        color: "bg-blue-500"
    },
    {
        id: 3,
        title: "Inclusive Education Strategies",
        category: "Special Ed",
        enrolled: 18,
        completion: 92,
        avgTime: "3h 45m",
        deadline: "Mar 30, 2024",
        color: "bg-purple-500"
    },
     {
        id: 4,
        title: "Assessment & Evaluation",
        category: "Pedagogy",
        enrolled: 30,
        completion: 12,
        avgTime: "2h 15m",
        deadline: "Jun 10, 2024",
        color: "bg-orange-500"
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Courses</h1>
          <p className="text-gray-500 mt-1">Track enrollment and learning outcomes.</p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-lg hover:bg-primary/90 transition-colors shadow-sm font-medium">
            <Plus className="h-4 w-4" />
            Assign Course
        </button>
      </div>

       <div className="flex gap-4 items-center bg-white p-4 rounded-2xl border border-gray-200 shadow-sm">
        <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
                type="text"
                placeholder="Search courses..."
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm"
            />
        </div>
        <button className="flex items-center gap-2 text-gray-600 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 text-sm font-medium">
            <Filter className="h-4 w-4" />
            Filter
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
            <div key={course.id} className="group flex flex-col bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg hover:border-primary/20 transition-all duration-300">
                <div className="p-6 flex-1">
                    <div className="flex justify-between items-start mb-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold text-white ${course.color}`}>
                            {course.category}
                        </span>
                        <button className="text-gray-400 hover:text-gray-600">
                            <MoreVertical className="h-4 w-4" />
                        </button>
                    </div>
                    
                    <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-primary transition-colors">{course.title}</h3>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                        <div className="flex items-center gap-1.5">
                            <Users className="h-4 w-4" />
                            <span>{course.enrolled}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <Clock className="h-4 w-4" />
                            <span>{course.avgTime}</span>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-600 font-medium">Completion</span>
                            <span className="text-gray-900 font-bold">{course.completion}%</span>
                        </div>
                        <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                            <div
                                className={`h-full rounded-full transition-all duration-500 ${course.color}`}
                                style={{ width: `${course.completion}%` }}
                            />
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
        <button className="flex flex-col items-center justify-center p-6 rounded-2xl border-2 border-dashed border-gray-200 hover:border-primary/50 hover:bg-primary/5 transition-all gap-4 text-gray-400 hover:text-primary h-full min-h-[280px]">
            <div className="h-12 w-12 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-white transition-colors">
                <Plus className="h-6 w-6" />
            </div>
            <span className="font-medium">Browse Course Catalog</span>
        </button>
      </div>
    </div>
  );
}
