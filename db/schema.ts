import { sql } from "drizzle-orm";
import { relations } from "drizzle-orm";
import { text, integer, sqliteTable } from "drizzle-orm/sqlite-core";

export const students = sqliteTable("students", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  company: text("company").notNull(),
  industry: text("industry").notNull(),
  role: text("role").notNull(),
  country: text("country").notNull(),
  spanishLevel: text("spanish_level").notNull(),
  firstClassDate: text("first_class_date").notNull(),
  lastClassTakenDate: text("last_class_taken_date").notNull(),
  notesGlobal: text("notes_global").notNull(),
});

export const contents = sqliteTable("contents", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  link: text("link"),
});

export const lessons = sqliteTable("lessons", {
  id: text("id").primaryKey(),
  studentId: text("student_id")
    .notNull()
    .references(() => students.id, { onDelete: "cascade" }),
  date: text("date").notNull(),
  isFirstClass: integer("is_first_class", { mode: "boolean" }).notNull(),
  previousTopic: text("previous_topic").notNull(),
  previousTeacher: text("previous_teacher").notNull(),
  homeworkSuggested: text("homework_suggested").notNull(),
  activities: text("activities").notNull().default(""),
  notes: text("notes").notNull(),
  duration: integer("duration").notNull(),
  contentId: text("content_id")
    .notNull()
    .references(() => contents.id),
  nextClassIdeas: text("next_class_ideas"),
  status: text("status").notNull().default("scheduled"), // scheduled = "Por darse", completed = "Dada"
});

export const studentsRelations = relations(students, ({ many }) => ({
  lessons: many(lessons),
}));

export const lessonsRelations = relations(lessons, ({ one }) => ({
  student: one(students, {
    fields: [lessons.studentId],
    references: [students.id],
  }),
  content: one(contents, {
    fields: [lessons.contentId],
    references: [contents.id],
  }),
}));

export type Student = typeof students.$inferSelect;
export type NewStudent = typeof students.$inferInsert;

export type Lesson = typeof lessons.$inferSelect;
export type NewLesson = typeof lessons.$inferInsert;

export type Content = typeof contents.$inferSelect;
export type NewContent = typeof contents.$inferInsert;
