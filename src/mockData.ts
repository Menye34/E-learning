import { Course } from "./types";

export const MOCK_COURSES: Course[] = [
  {
    id: "c1",
    title: "Edge Computing & Distribution",
    description: "Learn how to build resilient systems for the edge.",
    instructor: "Dr. Sarah Miller",
    thumbnail: "https://picsum.photos/seed/edge/400/200",
    progress: 45,
    totalLessons: 12,
    completedLessons: 5,
    lessons: [
      { id: "l1", title: "Introduction to Latency", type: "video", duration: 15, isCompleted: true, isDownloaded: true },
      { id: "l2", title: "CDN Architecture", type: "video", duration: 25, isCompleted: true, isDownloaded: true },
      { id: "l3", title: "Propelling Data Locally", type: "text", duration: 10, isCompleted: true, isDownloaded: false },
      { id: "l4", title: "Quiz: Edge Fundamentals", type: "quiz", duration: 5, isCompleted: false, isDownloaded: false },
    ]
  },
  {
    id: "c2",
    title: "Protocol Engineering",
    description: "Deep dive into HTTP/3, QUIC, and UDP optimization.",
    instructor: "Marcus Chen",
    thumbnail: "https://picsum.photos/seed/proto/400/200",
    progress: 10,
    totalLessons: 8,
    completedLessons: 1,
    lessons: [
      { id: "l5", title: "The History of TCP", type: "video", duration: 20, isCompleted: true, isDownloaded: false },
      { id: "l6", title: "QUIC Implementation", type: "video", duration: 35, isCompleted: false, isDownloaded: false },
    ]
  },
  {
    id: "c3",
    title: "Low Bandwidth UX Design",
    description: "Designing interfaces that survive 2G conditions.",
    instructor: "Elena Rodriguez",
    thumbnail: "https://picsum.photos/seed/ux/400/200",
    progress: 0,
    totalLessons: 15,
    completedLessons: 0,
    lessons: [
      { id: "l7", title: "Visual Hierarchy in Constraints", type: "text", duration: 12, isCompleted: false, isDownloaded: true },
    ]
  }
];
