"use server";

import { generateText } from "ai";
import { google } from "@ai-sdk/google";
import { generateLessonPrompt } from "@/app/lib/generateLessonPrompt";
import { db } from "@/db";
import { students, lessons, type Student, type Lesson } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { contents } from "../db/schema";

export async function createStudent(formData: FormData) {
  const name = formData.get("name") as string;
  const company = formData.get("company") as string;
  const industry = formData.get("industry") as string;
  const role = formData.get("role") as string;
  const country = formData.get("country") as string;
  const spanishLevel = formData.get("spanish_level") as string;
  const firstClassDate = formData.get("first_class_date") as string;
  const notesGlobal = (formData.get("notes_global") as string) || "";
  const lastClassTakenDate =
    (formData.get("last_class_taken_date") as string) || "";

  await db.insert(students).values({
    id: crypto.randomUUID(),
    name,
    company,
    industry,
    role,
    country,
    spanishLevel,
    firstClassDate,
    notesGlobal,
    lastClassTakenDate,
  });

  revalidatePath("/students");
  redirect("/students");
}

export async function getStudents(): Promise<Student[]> {
  return await db.query.students.findMany();
}

export async function getStudent(id: string): Promise<Student | undefined> {
  return await db.query.students.findFirst({
    where: eq(students.id, id),
  });
}

export async function getStudentLessonInfo(
  studentId: string,
): Promise<Lesson | undefined> {
  return await db.query.lessons.findFirst({
    where: eq(lessons.studentId, studentId),
  });
}

export async function generateLessonPlan(studentId: string, content: string) {
  const student = await db.query.students.findFirst({
    where: eq(students.id, studentId),
  });
  const lesson = await db.query.lessons.findFirst({
    where: eq(lessons.studentId, studentId),
  });

  if (!student || !lesson) {
    throw new Error("Student or Lesson not found");
  }

  const prompt = generateLessonPrompt(student, lesson, content);

  const { text } = await generateText({
    model: google("gemini-flash-latest"),
    prompt: prompt,
  });

  return text;
}

export async function generateLessonReport(
  studentName: string,
  topic: string,
  notes: string,
  isFirstClass: boolean,
) {
  const prompt = `Prepara el reporte de clase de español para mi alumno ${studentName}. El tema de hoy fué: ${topic}.
No tengas en cuenta mis errores ortográficos en la sección de notas, no uses emojis, ni separadores, solo haz saltos de línea para separar párrafos o secciones, para enumerar sólo usa *, no uses **, ni ---.
Esta es la estructura del reporte a seguir:

Hola ${studentName},

Breve Mensaje de Introducción.
${isFirstClass ? `\nObjetivos de aprendizaje: (Esta sección sólo es importante si es una primera lección inicial, sino no incluirla)\n\nLos objetivos de esta clase fueron/Los objetivos acordados para este programa de formación son:(Si es la primera clase en el Portal)\n\n` : ""}
Hoy hemos trabajado en:
${topic}

Breve descripción de lo que hicimos en clase, pequeño feedback.

Correcciones:

Dijiste:
Puedes decir:

Dijiste:
Puedes decir:



Vocabulario trabajado hoy:

* Palabra: breve explicación y/o ejemplo.


Saludos,
Monse

Notas de la clase de hoy:
${notes}`;

  const { text } = await generateText({
    model: google("gemini-flash-latest"),
    prompt: prompt,
  });

  return text;
}

export async function getStudentWithLastLesson(studentId: string) {
  const student = await db.query.students.findFirst({
    where: eq(students.id, studentId),
  });

  if (!student) return null;

  const lastLesson = await db.query.lessons.findFirst({
    where: eq(lessons.studentId, studentId),
    orderBy: (lessons, { desc }) => [desc(lessons.date)],
    with: {
      content: true,
    },
  });

  return { student, lastLesson };
}

export async function createLesson(formData: FormData) {
  const studentId = formData.get("student_id") as string;
  const dateStr = formData.get("date") as string;
  const timeStr = formData.get("time") as string;
  const endTimeStr = formData.get("end_time") as string;
  const previousTopic = formData.get("previous_topic") as string;
  const previousTeacher = formData.get("previous_teacher") as string;
  const topicName = formData.get("topic") as string;
  const link = formData.get("link") as string;
  const notes = formData.get("notes") as string;
  const nextClassIdeas = formData.get("next_class_ideas") as string;
  const homeworkSuggested = formData.get("homework_suggested") as string; // Plan for next class
  const activities = (formData.get("activities") as string) || "";
  const status = (formData.get("status") as string) || "scheduled";

  // Combine date and time
  const fullDate = new Date(`${dateStr}T${timeStr || "00:00"}`);
  const date = fullDate.toISOString();

  let duration = 60;
  if (timeStr && endTimeStr) {
    const start = new Date(`2000-01-01T${timeStr}`);
    const end = new Date(`2000-01-01T${endTimeStr}`);
    duration = Math.round((end.getTime() - start.getTime()) / 60000);
    if (duration <= 0) duration += 24 * 60;
  }

  // Create content for the current lesson topic
  const contentId = crypto.randomUUID();
  await db.insert(contents).values({
    id: contentId,
    name: topicName,
    description: "",
    link: link,
  });

  const lessonId = crypto.randomUUID();
  await db.insert(lessons).values({
    id: lessonId,
    studentId,
    date,
    isFirstClass: false,
    previousTopic,
    previousTeacher,
    homeworkSuggested: homeworkSuggested, // Plan for next class
    activities,
    notes,
    duration: duration,
    contentId: contentId,
    nextClassIdeas,
    status,
  });

  revalidatePath(`/students/${studentId}`);
  redirect(`/lessons?success=true`);
}

export async function getLessons() {
  const allLessons = await db.query.lessons.findMany({
    orderBy: (lessons, { desc }) => [desc(lessons.date)],
    with: {
      student: true,
      content: true,
    },
  });
  return allLessons;
}

export async function updateLesson(formData: FormData) {
  const lessonId = formData.get("lesson_id") as string;
  const status = formData.get("status") as string;
  const homeworkSuggested = formData.get("homework_suggested") as string;
  const activities = (formData.get("activities") as string) || "";
  const notes = formData.get("notes") as string;
  const nextClassIdeas = formData.get("next_class_ideas") as string;
  const dateStr = formData.get("date") as string;
  const timeStr = formData.get("time") as string;
  const endTimeStr = formData.get("end_time") as string;
  const previousTopic = formData.get("previous_topic") as string;
  const previousTeacher = formData.get("previous_teacher") as string;
  const topicName = formData.get("topic") as string;
  const link = formData.get("link") as string;

  let date = dateStr;
  let duration: number | undefined = undefined;

  if (timeStr) {
    const fullDate = new Date(`${dateStr}T${timeStr}`);
    date = fullDate.toISOString();
    if (endTimeStr) {
      const start = new Date(`2000-01-01T${timeStr}`);
      const end = new Date(`2000-01-01T${endTimeStr}`);
      duration = Math.round((end.getTime() - start.getTime()) / 60000);
      if (duration <= 0) duration += 24 * 60;
    }
  }

  // Retrieve existing lesson to check if we need to update content
  const existingLesson = await db.query.lessons.findFirst({
    where: eq(lessons.id, lessonId),
    with: { content: true },
  });

  if (!existingLesson) throw new Error("Lesson not found");

  // Update content
  await db
    .update(contents)
    .set({
      name: topicName,
      link: link,
    })
    .where(eq(contents.id, existingLesson.contentId));

  // Update lesson
  await db
    .update(lessons)
    .set({
      status,
      homeworkSuggested,
      activities,
      notes,
      nextClassIdeas,
      date,
      previousTopic,
      previousTeacher,
      ...(duration !== undefined && { duration }),
    })
    .where(eq(lessons.id, lessonId));

  revalidatePath("/lessons");
  revalidatePath(`/students/${existingLesson.studentId}/lesson`);
  revalidatePath(`/students/${existingLesson.studentId}`);
  redirect(
    `/students/${existingLesson.studentId}/lesson/${lessonId}?success=true`,
  );
}

export async function generateOralActivities(
  studentName: string,
  spanishLevel: string,
  topic: string,
  durationMinutes: number,
  officialMaterial: string,
) {
  // Contextualise pacing guidance by level
  const levelNote =
    spanishLevel.toLowerCase().includes("a") ||
    spanishLevel.toLowerCase().includes("básic") ||
    spanishLevel.toLowerCase().includes("basic")
      ? "El alumno es de nivel básico, por lo que trabaja más lento. Asigna más tiempo a cada actividad y usa vocabulario muy sencillo. Incluye menos actividades pero más detalladas."
      : spanishLevel.toLowerCase().includes("b")
        ? "El alumno está en nivel intermedio. Equilibra la cantidad de actividades con una dificultad moderada."
        : "El alumno es de nivel avanzado y puede manejar más interacción y complejidad. Puedes incluir más actividades y debatir temas más complejos.";

  const materialSection = officialMaterial.trim()
    ? `\nMaterial oficial proporcionado (úsalo como base para las actividades):\n"""\n${officialMaterial.trim()}\n"""\n`
    : "";

  const prompt = `Eres una profesora de español experta en diseñar clases comunicativas y dinámicas.
Diseña actividades orales para una clase de español con las siguientes características:

* Alumno: ${studentName}
* Nivel: ${spanishLevel}
* Tema de la clase: ${topic}
* Duración total de la clase: ${durationMinutes} minutos
${materialSection}
Consideraciones de nivel: ${levelNote}

INSTRUCCIONES:
* Las actividades deben cubrir TODO el tiempo de la clase (${durationMinutes} minutos en total). Indica el tiempo estimado para cada actividad.
* Cada actividad debe ser mayoritariamente oral/conversacional.
* Ordénalas de menor a mayor dificultad (calentamiento → práctica → producción libre).
* No uses emojis ni caracteres especiales, solo texto plano.
* Para separar secciones usa solo saltos de línea.
* Para enumerar usa *.
* Sé extremadamente conciso: no expliques el objetivo ni los pasos para el profesor.
* Escribe directamente las preguntas, comandos o instrucciones que el profesor dirá al alumno. La respuesta debe ser como si la IA ya fuera el profesor hablando directamente con el alumno.
* Si es necesario, incluye un título explícito para la siguiente actividad o breves notas aclaratorias entre paréntesis.

Estructura de cada actividad:
* Nombre de la actividad (tiempo estimado)
* [Preguntas, instrucciones o actividades directas para el alumno]`;

  const { text } = await generateText({
    model: google("gemini-flash-latest"),
    prompt,
  });

  return text;
}
