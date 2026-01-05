'use client';

import { Search, Filter, Plus, Mail, BookOpen, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { AddTeacherModal } from "@/components/AddTeacherModal";
import { TeacherActionMenu } from "@/components/TeacherActionMenu";
import { api } from "@/services/api";
import { Teacher, TeacherStatus } from "@/types";

export default function TeachersPage() {
    const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [teachers, setTeachers] = useState<Teacher[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const fetchTeachers = async () => {
        try {
            const data = await api.school.teachers.list();
            setTeachers(data);
        } catch (error) {
            console.error('Failed to fetch teachers:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchTeachers();
    }, []);

    const handleInvite = async (email: string) => {
        try {
            await api.school.teachers.link(email);
            await fetchTeachers(); // Refresh list
        } catch (error) {
            console.error('Failed to invite teacher:', error);
            alert('Failed to invite teacher');
        }
    };

    const handleDeactivate = async (id: string) => {
        if (confirm('Are you sure you want to deactivate this teacher?')) {
            try {
                await api.school.teachers.updateStatus(id, TeacherStatus.INACTIVE);
                await fetchTeachers();
            } catch (error) {
                console.error('Failed to deactivate teacher:', error);
                alert('Failed to deactivate teacher');
            }
        }
    };

    const handleResetPassword = (id: string) => {
        alert(`Password reset link (mock) sent to teacher ID ${id}`);
    };

    const handleResendInvite = (id: string) => {
        alert(`Invitation resent (mock) to teacher ID ${id}`);
    };

    const filteredTeachers = teachers.filter(t =>
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const getInitials = (name: string) => {
        return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-96">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Teachers</h1>
                    <p className="text-gray-500 mt-1">Manage staff access and view learning progress.</p>
                </div>
                <button
                    onClick={() => setIsInviteModalOpen(true)}
                    className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-lg hover:bg-primary/90 transition-colors  font-medium"
                >
                    <Plus className="h-4 w-4" />
                    Add Teacher
                </button>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200  overflow-hidden">
                {/* Toolbar */}
                <div className="p-4 border-b border-gray-100 flex gap-4 items-center">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by name or email..."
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

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50/50 border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4 font-semibold text-gray-500">Teacher</th>
                                <th className="px-6 py-4 font-semibold text-gray-500">Assignment</th>
                                <th className="px-6 py-4 font-semibold text-gray-500">Status</th>
                                <th className="px-6 py-4 font-semibold text-gray-500">Last Active</th>
                                <th className="px-6 py-4 font-semibold text-gray-500 w-10"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredTeachers.map((teacher) => (
                                <tr key={teacher.id} className="group hover:bg-gray-50/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-bold text-xs ring-2 ring-white">
                                                {teacher.initials || getInitials(teacher.name)}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-gray-900">{teacher.name}</p>
                                                <div className="flex items-center gap-1 text-gray-500 text-xs">
                                                    <Mail className="h-3 w-3" />
                                                    {teacher.email}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2 text-gray-600">
                                            <BookOpen className="h-4 w-4 text-gray-400" />
                                            <span>{teacher.coursesCount} Courses</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border
                                    ${teacher.status === TeacherStatus.COMPLETED ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                                                teacher.status === TeacherStatus.ACTIVE ? 'bg-blue-50 text-blue-700 border-blue-100' :
                                                    teacher.status === TeacherStatus.PENDING ? 'bg-amber-50 text-amber-700 border-amber-100' :
                                                        'bg-gray-50 text-gray-600 border-gray-200'
                                            }`}>
                                            <span className={`h-1.5 w-1.5 rounded-full mr-1.5 
                                        ${teacher.status === TeacherStatus.COMPLETED ? 'bg-emerald-500' :
                                                    teacher.status === TeacherStatus.ACTIVE ? 'bg-blue-500' :
                                                        teacher.status === TeacherStatus.PENDING ? 'bg-amber-500' :
                                                            'bg-gray-400'
                                                }`}
                                            ></span>
                                            {teacher.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-gray-500 font-mono text-xs">
                                        {teacher.lastActive || '-'}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <TeacherActionMenu
                                            teacherId={teacher.id}
                                            teacherName={teacher.name}
                                            onDeactivate={handleDeactivate}
                                            onResetPassword={handleResetPassword}
                                            onResendInvite={handleResendInvite}
                                        />
                                    </td>
                                </tr>
                            ))}
                            {filteredTeachers.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                                        No teachers found. Invite some teachers to get started!
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Placeholder */}
                <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
                    <span>Showing {filteredTeachers.length} of {teachers.length} teachers</span>
                    <div className="flex gap-2">
                        <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50" disabled>Prev</button>
                        <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50">Next</button>
                    </div>
                </div>
            </div>

            <AddTeacherModal
                isOpen={isInviteModalOpen}
                onClose={() => setIsInviteModalOpen(false)}
                onInvite={handleInvite}
            />
        </div>
    );
}
