'use client';

import { X, Calendar, Search, Loader2 } from 'lucide-react';
import { useState } from 'react';

interface AssignCourseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAssign: (courseIds: number[], teacherIds: number[], deadline: string) => Promise<void>;
  courses: Array<{ id: number; title: string }>;
  teachers: Array<{ id: number; name: string }>;
}

export function AssignCourseModal({ isOpen, onClose, onAssign, courses, teachers }: AssignCourseModalProps) {
  const [selectedCourses, setSelectedCourses] = useState<number[]>([]);
  const [selectedTeachers, setSelectedTeachers] = useState<number[]>([]);
  const [deadline, setDeadline] = useState('');
  const [searchTeacher, setSearchTeacher] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedCourses.length === 0 || selectedTeachers.length === 0 || !deadline) return;

    setIsLoading(true);
    await onAssign(selectedCourses, selectedTeachers, deadline);
    setIsLoading(false);
    
    // Reset form
    setSelectedCourses([]);
    setSelectedTeachers([]);
    setDeadline('');
    onClose();
  };

  const toggleSelection = (id: number, list: number[], setList: (ids: number[]) => void) => {
    if (list.includes(id)) {
      setList(list.filter(item => item !== id));
    } else {
      setList([...list, id]);
    }
  };

  const filteredTeachers = teachers.filter(t => t.name.toLowerCase().includes(searchTeacher.toLowerCase()));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl overflow-hidden animate-in fade-in zoom-in duration-200 max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-gray-100 flex-shrink-0">
          <h3 className="text-lg font-bold text-gray-900">Assign Course</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Step 1: Select Course */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Course(s)</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-40 overflow-y-auto p-1">
                    {courses.map(course => (
                        <div 
                            key={course.id}
                            onClick={() => toggleSelection(course.id, selectedCourses, setSelectedCourses)}
                            className={`p-3 rounded-lg border cursor-pointer transition-all ${
                                selectedCourses.includes(course.id) 
                                ? 'border-primary bg-primary/5 ring-1 ring-primary' 
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                        >
                            <p className="text-sm font-medium text-gray-900 line-clamp-1">{course.title}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Step 2: Set Deadline */}
            <div>
                <label htmlFor="deadline" className="block text-sm font-medium text-gray-700 mb-2">Completion Deadline</label>
                <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input 
                        type="date"
                        id="deadline"
                        required
                        value={deadline}
                        onChange={(e) => setDeadline(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                </div>
            </div>

            {/* Step 3: Select Teachers */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Teachers</label>
                <div className="relative mb-3">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input 
                        type="text" 
                        placeholder="Search teachers..."
                        value={searchTeacher}
                        onChange={(e) => setSearchTeacher(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                </div>
                
                <div className="border border-gray-200 rounded-xl overflow-hidden max-h-48 overflow-y-auto">
                    {filteredTeachers.map(teacher => (
                         <div 
                            key={teacher.id}
                            onClick={() => toggleSelection(teacher.id, selectedTeachers, setSelectedTeachers)}
                            className={`flex items-center justify-between p-3 border-b last:border-0 border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors ${
                                selectedTeachers.includes(teacher.id) ? 'bg-primary/5' : ''
                            }`}
                        >
                            <span className="text-sm text-gray-700">{teacher.name}</span>
                            <div className={`h-5 w-5 rounded border flex items-center justify-center ${
                                selectedTeachers.includes(teacher.id) ? 'bg-primary border-primary' : 'border-gray-300 bg-white'
                            }`}>
                                {selectedTeachers.includes(teacher.id) && <span className="text-white text-xs">✓</span>}
                            </div>
                        </div>
                    ))}
                    {filteredTeachers.length === 0 && (
                        <div className="p-4 text-center text-sm text-gray-500">No teachers found.</div>
                    )}
                </div>
                <div className="mt-2 text-xs text-gray-500 text-right">
                    {selectedTeachers.length} teacher(s) selected
                </div>
            </div>
        </form>

        <div className="p-6 border-t border-gray-100 flex gap-3 flex-shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg text-gray-600 font-medium hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={isLoading || selectedCourses.length === 0 || selectedTeachers.length === 0 || !deadline}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Assigning...
                </>
              ) : (
                'Assign Course'
              )}
            </button>
        </div>
      </div>
    </div>
  );
}

