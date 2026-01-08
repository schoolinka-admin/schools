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

export enum TeacherStatus {
    ACTIVE = 'active',
    INACTIVE = 'inactive',
    PENDING = 'pending',
    COMPLETED = 'completed'
}

export interface TeacherLinkResponse {
    id: string; // The link ID, e.g., "d45ec4eb-d55f-4c0d-b1a6-a7dcbb5a64cf"
    school_id: string;
    teacher_id: string;
    status: TeacherStatus; // "active"
    onboarded_at?: string;
    created_at?: string;
    updated_at?: string;
}

export interface TeacherResponse {
    junctionId: string;
    status: TeacherStatus;
    onboarded_at: string;
    user_id: string;
    first_name: string;
    last_name: string;
    slug: string;
    gender: string;
    password?: string;
    bio?: string;
    phone: string;
    avatar_key: string | null;
    location: {
        city: string | null;
        state: string | null;
        country: string | null;
    };
    teaching_category: string;
    verified_at?: string;
    created_at: string;
    updated_at: string;
    email: string;
}

export interface Teacher {
    id: string;
    name: string;
    email: string;
    status: TeacherStatus;
    coursesCount: number;
    lastActive?: string;
    initials?: string;
}

export interface StatsSummary {
    learningActivities: {
        value: number;
        trend: number;
        isPositive: boolean;
    };
    assessmentsTaken: {
        value: number;
        trend: number;
        isPositive: boolean;
    };
    overview: {
        teachersOnboarded: number;
        activeTeachers: number;
        coursesAssigned: number;
    };
}

export interface ActivityTrend {
    labels: string[];
    data: number[];
}

export interface TCATSummary {
    averageCompetency: {
        score: number;
        maxScore: number;
        level: string;
    };
    topStrength: {
        category: string;
        score: number;
    };
    areaForGrowth: {
        category: string;
        score: number;
    };
}
export interface Course {
    id: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    created_at: string;
    avg_rating: number;
    total_lessons: string;
    categories: Array<{ name: string; slug: string }>;
    poster?: string;
    // Keep some optional fields from before if needed by UI placeholders
    category?: string;
    thumbnail?: string;
    duration?: string;
    level?: string;
    status?: string;
    updated_at?: string;
}

export interface CourseResponse {
    docs: Course[];
    total: number;
    totalPages: number;
    current: number;
    prev: string | null;
    next: string | null;
}
