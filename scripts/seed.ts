import { db } from "../db";
import * as schema from "../db/schema";

const mockStudents = [
  {
    id: "1",
    name: "Maria",
    company: "EC",
    industry: "Technology",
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
    industry: "Education",
    role: "Customer Support",
    country: "Italy",
    spanishLevel: "B1+",
    firstClassDate: "2026-01-01",
    notesGlobal: "",
    lastClassTakenDate: "2026-01-18",
  },
];

const mockContents = [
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

const mockLessons = [
  {
    id: "1",
    studentId: "1",
    date: "2026-02-25",
    isFirstClass: true,
    previousTopic: "Contenido 1 para Maria",
    previousTeacher: "Maria",
    homeworkSuggested: "Contenido 2 para Maria",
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
    previousTeacher: "Maria",
    homeworkSuggested: "Condicional si +indicativo/subjuntivo",
    notes: "",
    duration: 60,
    contentId: "1",
  },
];

async function main() {
  console.log("Seeding database...");

  try {
    // Clear existing data
    await db.delete(schema.lessons);
    await db.delete(schema.contents);
    await db.delete(schema.students);

    // Insert students
    await db.insert(schema.students).values(mockStudents);

    // Insert contents
    await db.insert(schema.contents).values(mockContents);

    // Insert lessons
    await db.insert(schema.lessons).values(mockLessons);

    console.log("Database seeded successfully!");
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}

main();
