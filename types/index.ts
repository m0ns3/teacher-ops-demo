export interface Student {
  id: string;
  name: string;
  company: string;
  industry: string;
  role: string;
  country: string;
  spanishLevel: string;
  firstClassDate: string;
  lastClassTakenDate: string;
  notesGlobal: string;
}

export interface Lesson {
  id: string;
  studentId: string;
  date: string;
  isFirstClass: boolean;
  previousTopic: string;
  previousTeacher: string;
  homeworkSuggested: string;
  notes: string;
  duration: number;
  contentId: string;
}
export interface Content {
  id: string;
    name: string;
    description: string;
} 


export type TopicStatus = "ok" | "needs_practice" | "blocked";


export interface GoFluentTopic {
id: string; // internal id
name: string; // official goFluent topic name
level: "A1" | "A1+" | "A2" | "B1" | "B2" | "C1";
category?: string; // grammar, vocabulary, communication, etc.
}


// Topic history per student
export interface StudentTopicProgress {
studentId: string;
topicId: string;
lastWorkedAt: string; // ISO date
status: TopicStatus; // ok | needs_practice | blocked
}


// Rule engine (conceptual, not implemented yet):
// - blocked: always eligible for reassignment
// - needs_practice: eligible after 4–6 weeks
// - ok: not eligible unless explicitly forced
// - no history: eligible by default