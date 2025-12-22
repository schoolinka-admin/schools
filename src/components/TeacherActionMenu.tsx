'use client';

import { MoreHorizontal, UserX, RotateCcw, ShieldAlert, Mail } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface TeacherActionMenuProps {
  teacherId: number;
  teacherName: string;
  onDeactivate: (id: number) => void;
  onResetPassword: (id: number) => void;
  onResendInvite: (id: number) => void;
}

export function TeacherActionMenu({ teacherId, teacherName, onDeactivate, onResetPassword, onResendInvite }: TeacherActionMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
      >
        <MoreHorizontal className="h-4 w-4" />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-1 z-20 animate-in fade-in zoom-in-95 duration-100">
           <div className="px-3 py-2 border-b border-gray-50">
             <p className="text-xs font-medium text-gray-500 truncate">Actions for {teacherName.split(' ')[0]}</p>
           </div>
           
           <button
             onClick={() => { onResendInvite(teacherId); setIsOpen(false); }}
             className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
           >
             <Mail className="h-4 w-4 text-gray-400" />
             Resend Invite
           </button>
           
           <button
             onClick={() => { onResetPassword(teacherId); setIsOpen(false); }}
             className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
           >
             <RotateCcw className="h-4 w-4 text-gray-400" />
             Reset Password
           </button>

           <div className="my-1 border-t border-gray-50"></div>

           <button
             onClick={() => { onDeactivate(teacherId); setIsOpen(false); }}
             className="w-full text-left px-3 py-2 text-sm text-rose-600 hover:bg-rose-50 flex items-center gap-2"
           >
             <UserX className="h-4 w-4" />
             Deactivate
           </button>
        </div>
      )}
    </div>
  );
}

