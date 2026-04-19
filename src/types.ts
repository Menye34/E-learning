export type ConnectionQuality = 'excellent' | 'good' | 'fair' | 'poor' | 'offline';

export interface Lesson {
  id: string;
  title: string;
  type: 'video' | 'text' | 'quiz' | 'lab';
  duration: number; // minutes
  isCompleted: boolean;
  isDownloaded: boolean;
  contentUrl?: string; // High quality
  lowBandwidthUrl?: string; // Low quality
}

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  thumbnail: string;
  progress: number;
  totalLessons: number;
  completedLessons: number;
  lessons: Lesson[];
}

export interface UserProgress {
  courseId: string;
  lessonId: string;
  timestamp: number;
  score?: number;
}
