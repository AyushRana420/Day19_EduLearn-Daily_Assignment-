export interface Course {
    id: number;
    title: string;
    instructor?: string;
    duration?: string; // e.g. "4 weeks"
    description?: string;
}