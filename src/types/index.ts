export interface SchoolProfile {
    id: string;
    name: string;
    email: string;
    phone: string;
    address?: string;
    website?: string;
    logo?: string;
    admin_name?: string;
    adminName?: string;
}

export interface AcademicTerm {
    id: string;
    name: string;
    year: string;
    startDate: string;
    endDate: string;
    isActive: boolean;
}
