'use client';

import { Search, Filter, Plus, Clock, MoreVertical, Calendar, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { AssignCourseModal } from "@/components/AssignCourseModal";
import { CourseDetailsModal } from "@/components/CourseDetailsModal";
import { api } from "@/services/api";
import { Course, Teacher } from "@/types";

export default function CoursesPage() {
    const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [courses, setCourses] = useState<Course[]>([]);
    const [teachers, setTeachers] = useState<Teacher[]>([]);
    const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
    const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const fetchInitialData = async () => {
        setIsLoading(true);
        try {
            const [coursesData, teachersData] = await Promise.all([
                api.courses.list(1, 20),
                api.school.teachers.list()
            ]);
            setCourses(coursesData.docs);
            setTeachers(teachersData);
        } catch (error) {
            console.error("Error fetching courses/teachers:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchInitialData();
    }, []);

    const handleAssign = async (courseIds: string[], teacherIds: string[], deadline: string) => {
        try {
            const response = await api.courses.assign({
                courseIds,
                teacherIds,
                deadline: new Date(deadline).toISOString(),
            });

            if (response.success) {
                alert(response.message || `Successfully assigned ${courseIds.length} course(s) to ${teacherIds.length} teacher(s)`);
            } else {
                throw new Error(response.message || "Failed to assign courses");
            }
        } catch (error: any) {
            console.error("Assignment failed:", error);
            alert(error.response?.data?.message || error.message || "An error occurred while assigning courses");
            throw error; // Rethrow to allow modal to handle error state if needed
        }
    };

    const handleViewDetails = (course: Course) => {
        setSelectedCourse(course);
        setIsDetailsModalOpen(true);
    };

    const filteredCourses = courses.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));

    // Function to generate a random color for courses since API might not have it
    const getCourseColor = (id: string) => {
        const colors = ['bg-emerald-500', 'bg-blue-500', 'bg-purple-500', 'bg-orange-500', 'bg-rose-500'];
        const index = parseInt(id.replace(/\D/g, '') || '0') % colors.length;
        return colors[index];
    };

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

            {isLoading ? (
                <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    <p className="text-gray-500 font-medium">Loading courses...</p>
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {filteredCourses.map((course) => (
                        <div
                            key={course.id}
                            onClick={() => handleViewDetails(course)}
                            className="group flex flex-col bg-white rounded-2xl border border-gray-200  hover:shadow-lg hover:border-primary/20 transition-all duration-300 cursor-pointer"
                        >
                            <div className="p-6 flex-1">
                                <div className="flex justify-between items-start mb-4">
                                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold text-white ${getCourseColor(course.id)}`}>
                                        {course.categories[0]?.name || "General"}
                                    </span>
                                    <button className="text-gray-400 hover:text-gray-600">
                                        <MoreVertical className="h-4 w-4" />
                                    </button>
                                </div>

                                <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-primary transition-colors line-clamp-2 min-h-14">{course.name}</h3>

                                <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                                    <div className="flex items-center gap-1.5" title="Total Lessons">
                                        <Clock className="h-4 w-4" />
                                        <span>{course.total_lessons} Lessons</span>
                                    </div>
                                    <div className="flex items-center gap-1.5 font-medium text-emerald-600">
                                        <span>Rating: {course.avg_rating.toFixed(1)}</span>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600 font-medium">Course Status</span>
                                        <span className="text-gray-900 font-bold">{course.price === 0 ? 'Free' : `$${course.price}`}</span>
                                    </div>
                                    <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full rounded-full transition-all duration-500 ${getCourseColor(course.id)}`}
                                            style={{ width: `100%` }}
                                        />
                                    </div>

                                    <p className="text-xs text-gray-500 line-clamp-2 mt-2">{course.description}</p>
                                </div>
                            </div>

                            <div className="px-6 py-4 bg-gray-50/50 border-t border-gray-100 rounded-b-2xl flex justify-between items-center text-xs text-gray-500">
                                <div className="flex items-center gap-1.5">
                                    <Calendar className="h-3.5 w-3.5" />
                                    <span>Created: {new Date(course.created_at).toLocaleDateString()}</span>
                                </div>
                                <span className="text-primary font-medium hover:underline">View Details</span>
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
            )}

            <AssignCourseModal
                isOpen={isAssignModalOpen}
                onClose={() => setIsAssignModalOpen(false)}
                onAssign={handleAssign}
                courses={courses}
                teachers={teachers}
            />

            <CourseDetailsModal
                isOpen={isDetailsModalOpen}
                onClose={() => setIsDetailsModalOpen(false)}
                course={selectedCourse}
            />
        </div>
    );
}
