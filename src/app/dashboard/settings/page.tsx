'use client';

import { useState, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { api } from '@/services/api';
import { Save, Building2, Calendar, Loader2 } from 'lucide-react';

export default function SettingsPage() {
    const { schoolProfile, currentTerm, setSchoolProfile, setCurrentTerm } = useStore();
    const [activeTab, setActiveTab] = useState<'profile' | 'term'>('profile');
    const [isSaving, setIsSaving] = useState(false);

    // Local state for forms
    const [profileForm, setProfileForm] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        website: '',
        adminName: '',
    });

    const [termForm, setTermForm] = useState({
        name: '',
        year: '',
        startDate: '',
        endDate: '',
    });

    // Load data into forms when context is ready
    useEffect(() => {
        if (schoolProfile) {
            setProfileForm({
                name: schoolProfile.name,
                email: schoolProfile.email,
                phone: schoolProfile.phone,
                address: schoolProfile.address || '',
                website: schoolProfile.website || '',
                adminName: schoolProfile.admin_name || '',
            });
        }
        if (currentTerm) {
            setTermForm({
                name: currentTerm.name,
                year: currentTerm.year,
                startDate: currentTerm.startDate,
                endDate: currentTerm.endDate,
            });
        }
    }, [schoolProfile, currentTerm]);

    const handleProfileSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            const updated = await api.school.updateProfile(profileForm);
            setSchoolProfile(updated);
            alert('School profile updated successfully!');
        } catch (error) {
            console.error(error);
            alert('Failed to update profile');
        } finally {
            setIsSaving(false);
        }
    };

    const handleTermSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            const updated = await api.term.update(termForm);
            setCurrentTerm(updated);
            alert('Term details updated successfully!');
        } catch (error) {
            console.error(error);
            alert('Failed to update term');
        } finally {
            setIsSaving(false);
        }
    };

    if (!schoolProfile && !currentTerm) {
        return (
            <div className="flex items-center justify-center h-96">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">School Settings</h1>
                <p className="text-sm text-gray-500">Manage your school profile and academic sessions</p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                {/* Tabs */}
                <div className="flex border-b border-gray-200">
                    <button
                        onClick={() => setActiveTab('profile')}
                        className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors relative ${activeTab === 'profile'
                            ? 'text-primary bg-primary/5'
                            : 'text-gray-600 hover:bg-gray-50'
                            }`}
                    >
                        <Building2 className="h-4 w-4" />
                        School Profile
                        {activeTab === 'profile' && (
                            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"></div>
                        )}
                    </button>
                    <button
                        onClick={() => setActiveTab('term')}
                        className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors relative ${activeTab === 'term'
                            ? 'text-primary bg-primary/5'
                            : 'text-gray-600 hover:bg-gray-50'
                            }`}
                    >
                        <Calendar className="h-4 w-4" />
                        Academic Term
                        {activeTab === 'term' && (
                            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"></div>
                        )}
                    </button>
                </div>

                <div className="p-8">
                    {activeTab === 'profile' ? (
                        <form onSubmit={handleProfileSubmit} className="space-y-6">
                            <div className="grid gap-6 md:grid-cols-2">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">School Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={profileForm.name}
                                        onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Administrator Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={profileForm.adminName}
                                        onChange={(e) => setProfileForm({ ...profileForm, adminName: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Email Address</label>
                                    <input
                                        type="email"
                                        required
                                        value={profileForm.email}
                                        onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Phone Number</label>
                                    <input
                                        type="text"
                                        required
                                        value={profileForm.phone}
                                        onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                                    />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-sm font-medium text-gray-700">Address</label>
                                    <input
                                        type="text"
                                        required
                                        value={profileForm.address}
                                        onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                                    />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-sm font-medium text-gray-700">Website (Optional)</label>
                                    <input
                                        type="url"
                                        value={profileForm.website}
                                        onChange={(e) => setProfileForm({ ...profileForm, website: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                                        placeholder="https://"
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end pt-4 border-t border-gray-100">
                                <button
                                    type="submit"
                                    disabled={isSaving}
                                    className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50"
                                >
                                    {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    ) : (
                        <form onSubmit={handleTermSubmit} className="space-y-6">
                            <div className="grid gap-6 md:grid-cols-2">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Current Term Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={termForm.name}
                                        onChange={(e) => setTermForm({ ...termForm, name: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                                        placeholder="e.g. First Term"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Academic Year</label>
                                    <input
                                        type="text"
                                        required
                                        value={termForm.year}
                                        onChange={(e) => setTermForm({ ...termForm, year: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                                        placeholder="e.g. 2024/2025"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Start Date</label>
                                    <input
                                        type="date"
                                        required
                                        value={termForm.startDate}
                                        onChange={(e) => setTermForm({ ...termForm, startDate: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">End Date</label>
                                    <input
                                        type="date"
                                        required
                                        value={termForm.endDate}
                                        onChange={(e) => setTermForm({ ...termForm, endDate: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end pt-4 border-t border-gray-100">
                                <button
                                    type="submit"
                                    disabled={isSaving}
                                    className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50"
                                >
                                    {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                                    Update Term Info
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
