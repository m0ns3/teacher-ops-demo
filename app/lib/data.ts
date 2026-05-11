import { Content, Lesson, Student } from "@/types";

export const mockStudents: Student[] = [
  {
    id: "1",
    name: "Agathe",
    company: "Sanofi",
    industry: "Pharma",
    role: "Manager",
    country: "France",
    spanishLevel: "A1",
    firstClassDate: "2022-01-01",
    notesGlobal: "",
    lastClassTakenDate: "2025-12-15",
  },
  {
    id: "2",
    name: "Sara",
    company: "NET",
    industry: "Pharma",
    role: "Manager",
    country: "Italy",
    spanishLevel: "B1+",
    firstClassDate: "2026-01-01",
    notesGlobal: "",
    lastClassTakenDate: "2026-01-18",
  },
];

export const mockContents: Content[] = [
  {
    id: "1",
    name: "Contenido 1",
    description: "Descripción del contenido 1",
  },
  {
    id: "2",
    name: "Contenido 2",
    description: "Descripción del contenido 2",
  },
];

export const mockLessons: Lesson[] = [
  {
    id: "1",
    studentId: "1",
    date: "2026-02-25",
    isFirstClass: true,
    previousTopic: "Contenido 1 para Agathe",
    previousTeacher: "Agathe",
    homeworkSuggested: "Contenido 2 para Agathe",
    notes: "",
    duration: 60,
    contentId: "1",
  },
  {
    id: "2",
    studentId: "2",
    date: "2026-02-20",
    isFirstClass: true,
    previousTopic: "Contenido 1 para Sara",
    previousTeacher: "Agathe",
    homeworkSuggested: "Condicional si +indicativo/subjuntivo",
    notes: "",
    duration: 60,
    contentId: "1",
  },
];
