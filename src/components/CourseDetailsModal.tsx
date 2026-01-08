'use client';

import { X, Clock, Star, BookOpen, Tag, Calendar, DollarSign } from 'lucide-react';
import { Course } from '@/types';

interface CourseDetailsModalProps {
    isOpen: boolean;
    onClose: () => void;
    course: Course | null;
}

export function CourseDetailsModal({ isOpen, onClose, course }: CourseDetailsModalProps) {
    if (!isOpen || !course) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-hidden">
            <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl overflow-hidden animate-in fade-in zoom-in duration-200 max-h-[90vh] flex flex-col">
                {/* Header with Background Poster */}
                <div className="relative h-48 sm:h-64 flex-shrink-0">
                    {course.poster ? (
                        <img
                            src={course.poster}
                            alt={course.name}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                            <BookOpen className="h-16 w-16 text-primary/40" />
                        </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full text-white transition-colors"
                    >
                        <X className="h-5 w-5" />
                    </button>
                    <div className="absolute bottom-6 left-6 right-6">
                        <div className="flex gap-2 mb-2">
                            {course.categories.map((cat, idx) => (
                                <span key={idx} className="px-2 py-0.5 bg-primary text-white text-[10px] font-bold uppercase tracking-wider rounded">
                                    {cat.name}
                                </span>
                            ))}
                        </div>
                        <h3 className="text-2xl font-bold text-white line-clamp-2 leading-tight">
                            {course.name}
                        </h3>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 sm:p-8">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                        <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                            <div className="flex items-center gap-2 text-gray-500 text-xs mb-1">
                                <Clock className="h-3.5 w-3.5" />
                                <span>Lessons</span>
                            </div>
                            <p className="font-bold text-gray-900">{course.total_lessons}</p>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                            <div className="flex items-center gap-2 text-gray-500 text-xs mb-1">
                                <Star className="h-3.5 w-3.5 text-amber-500" />
                                <span>Rating</span>
                            </div>
                            <p className="font-bold text-gray-900">{course.avg_rating.toFixed(1)}/5.0</p>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                            <div className="flex items-center gap-2 text-gray-500 text-xs mb-1">
                                <DollarSign className="h-3.5 w-3.5" />
                                <span>Price</span>
                            </div>
                            <p className="font-bold text-gray-900">{course.price === 0 ? 'Free' : `$${course.price}`}</p>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                            <div className="flex items-center gap-2 text-gray-500 text-xs mb-1">
                                <Calendar className="h-3.5 w-3.5" />
                                <span>Release</span>
                            </div>
                            <p className="font-bold text-gray-900">{new Date(course.created_at).getFullYear()}</p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">About this course</h4>
                            <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
                                {course.description}
                            </p>
                        </div>

                        <div className="pt-6 border-t border-gray-100">
                            <div className="flex items-center justify-between">
                                <div className="text-xs text-gray-500">
                                    <p>Course ID: {course.id}</p>
                                    <p>Last Updated: {new Date(course.created_at).toLocaleDateString()}</p>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="px-6 py-2.5 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
                                >
                                    Close Preview
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
