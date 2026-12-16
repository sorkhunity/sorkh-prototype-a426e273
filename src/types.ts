export type CourseCategory = 'game' | 'animation' | 'illustration' | 'ai';

export interface Course {
  id: string;
  title: string;
  description: string;
  category: CourseCategory;
  level: 'مقدماتی' | 'متوسط' | 'پیشرفته';
  price: number; // in Toman
  coverImage: string;
  lessonsCount: number;
  instructor: string;
  rating: number;
  studentsCount: number;
  createdAt?: string;
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  duration: string;
  videoUrl: string;
  completed?: boolean;
  content: string;
  order: number;
}

export interface Project {
  id: string;
  studentName: string;
  studentId?: string;
  courseTitle: string;
  imageUrl: string;
  status: 'pending' | 'approved' | 'revision';
  feedback: string;
  submittedAt: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number; // in Toman
  period: string;
  features: string[];
  popular?: boolean;
  badge?: string;
}

export interface AiPromptRecord {
  id: string;
  prompt: string;
  category: string;
  response: string;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  specialty: string;
  role: 'owner' | 'member';
  plan: string;
  status: 'active' | 'suspended';
  needsProfile?: boolean;
  createdAt?: string;
}

export interface PurchaseRequest {
  id: string;
  userId: string;
  userName: string;
  planId: string;
  planName: string;
  amount: number;
  currency: string;
  status: 'pending' | 'approved' | 'rejected';
  note?: string;
  createdAt: string;
}
