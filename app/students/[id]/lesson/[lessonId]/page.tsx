import { db } from "@/db";
import { lessons, students, contents } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { updateLesson } from "@/app/actions";
import { format } from "date-fns";
import { ReportGenerator } from "./ReportGenerator";
import { ActivitiesSection } from "./ActivitiesSection";

export default async function EditLessonPage({
    params,
    searchParams,
}: {
    params: Promise<{ id: string; lessonId: string }>;
    searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const { id: studentId, lessonId } = await params;
    const resolvedSearchParams = searchParams ? await searchParams : {};
    const showSuccess = resolvedSearchParams?.success === "true";

    const lesson = await db.query.lessons.findFirst({
        where: eq(lessons.id, lessonId),
        with: {
            student: true,
            content: true,
        },
    });

    if (!lesson || lesson.studentId !== studentId) {
        notFound();
    }

    const { student, content } = lesson;
    const lessonDate = new Date(lesson.date);
    const dateStr = format(lessonDate, "yyyy-MM-dd");
    const timeStr = format(lessonDate, "HH:mm");
    const endLessonDate = new Date(lessonDate.getTime() + (lesson.duration || 60) * 60000);
    const endTimeStr = format(endLessonDate, "HH:mm");

    return (
        <main className="p-6 w-full dark:bg-gray-900 dark:text-white">
            <Link href={`/lessons`} className="text-blue-600 hover:underline mb-4 inline-block dark:text-white">
                &larr; Volver a lecciones
            </Link>

            {showSuccess && (
                <div className="mb-6 p-4 bg-green-100 text-green-800 rounded-lg dark:bg-green-900/30 dark:text-green-200 border border-green-200 dark:border-green-800 flex justify-between items-center">
                    <span>Los cambios se han guardado exitosamente.</span>
                    <Link href={`/students/${studentId}/lesson/${lessonId}`} className="text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-200 text-sm font-medium">
                        Ocultar
                    </Link>
                </div>
            )}

            <form action={updateLesson} className="space-y-6">
                <input type="hidden" name="lesson_id" value={lesson.id} />

                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h1 className="text-2xl font-bold">Lección {format(lessonDate, "dd MMM")}</h1>
                        <p className="text-gray-500 dark:text-gray-400">{student.name}</p>
                    </div>

                    <div className="flex items-center space-x-2 bg-gray-100 p-2 rounded-lg dark:bg-gray-800">
                        <span className="text-sm font-medium">Estado:</span>
                        <select
                            name="status"
                            defaultValue={lesson.status}
                            className={`p-1 rounded text-sm font-semibold border-none focus:ring-2 focus:ring-blue-500 ${lesson.status === 'completed'
                                ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                                }`}
                        >
                            <option value="scheduled">Por darse</option>
                            <option value="completed">Dada</option>
                        </select>
                    </div>
                </div>

                {/* Date and Time Inputs */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Fecha</label>
                        <input
                            type="date"
                            name="date"
                            defaultValue={dateStr}
                            className="w-full border rounded p-2 dark:bg-gray-800 dark:border-gray-700"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Hora Inicio</label>
                        <input
                            type="time"
                            name="time"
                            defaultValue={timeStr}
                            className="w-full border rounded p-2 dark:bg-gray-800 dark:border-gray-700"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Hora Fin</label>
                        <input
                            type="time"
                            name="end_time"
                            defaultValue={endTimeStr}
                            className="w-full border rounded p-2 dark:bg-gray-800 dark:border-gray-700"
                        />
                    </div>
                </div>

                <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200 dark:bg-yellow-900/20 dark:border-yellow-700">
                    <h3 className="text-lg font-semibold mb-3 text-yellow-800 dark:text-yellow-200">Información de la clase</h3>

                    {/* C1 Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">C1 (Tema Anterior)</label>
                            <input
                                type="text"
                                name="previous_topic"
                                defaultValue={lesson.previousTopic}
                                className="w-full border rounded p-2 dark:bg-gray-800 dark:border-gray-700"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Profesor Anterior</label>
                            <input
                                type="text"
                                name="previous_teacher"
                                defaultValue={lesson.previousTeacher}
                                className="w-full border rounded p-2 dark:bg-gray-800 dark:border-gray-700"
                            />
                        </div>
                    </div>

                    {/* C2 Information */}
                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">C2 (Tema Actual / Tarea asignada)</label>
                        <input
                            type="text"
                            name="topic"
                            defaultValue={content.name}
                            required
                            className="w-full border rounded p-2 dark:bg-gray-800 dark:border-gray-700"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">Link (Material Oficial) <span className="text-gray-500 font-normal">(Opcional)</span></label>
                        <input
                            type="url"
                            name="link"
                            defaultValue={content.link || ""}
                            className="w-full border rounded p-2 dark:bg-gray-800 dark:border-gray-700"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                    <ActivitiesSection
                        initialActivities={lesson.activities}
                        studentName={student.name}
                        spanishLevel={student.spanishLevel}
                        topic={content.name}
                        durationMinutes={lesson.duration || 60}
                        isScheduled={lesson.status === "scheduled"}
                    />
                    <div>
                        <label className="block text-sm font-medium mb-1">Notas (Conversación)</label>
                        <textarea
                            name="notes"
                            rows={6}
                            defaultValue={lesson.notes}
                            className="w-full border rounded p-2 dark:bg-gray-800 dark:border-gray-700"
                            placeholder="Notas tomadas durante la clase..."
                        ></textarea>
                    </div>
                </div>

                {/* Plan for next class - Always visible but emphasized? Or show conditionally? 
            User said: "When a lesson was taken and change its status, then appear complete Plan para la siguiente clase"
            So it should be HIDDEN if status is "Por darse"? Or just "appear complete"? 
            "Appear complete" might mean "Please complete it".
            I'll make it always visible but add a visual cue or requirement if status is 'completed'.
            Using CSS peer-checked or JS is cleaner. Since this is a server component, I can't easily toggle visibility without client state.
            I'll keep it visible but maybe wrap in a details/summary or just leave it. 
            User requirement: "When a lesson was taken and change its status, then appear complete Plan para la siguiente clase".
            I will use a client component wrapper or just standard server rendering.
            Let's keep it simple: Always visible, but maybe labeled clearly.
        */}
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 dark:bg-blue-900/20 dark:border-blue-700">
                    <label className="block text-sm font-semibold mb-1 text-blue-800 dark:text-blue-200">Plan para la siguiente clase</label>
                    <input
                        type="text"
                        name="homework_suggested"
                        defaultValue={lesson.homeworkSuggested}
                        className="w-full border rounded p-2 dark:bg-gray-800 dark:border-gray-700"
                        placeholder="Tema sugerido para la próxima lección"
                    />
                    <p className="text-xs text-blue-600 dark:text-blue-300 mt-1">
                        Requerido si la clase se marca como &quot;Dada&quot;.
                    </p>
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Ideas para siguientes clases</label>
                    <textarea
                        name="next_class_ideas"
                        rows={3}
                        defaultValue={lesson.nextClassIdeas || ""}
                        className="w-full border rounded p-2 dark:bg-gray-800 dark:border-gray-700"
                    ></textarea>
                </div>

                <div className="flex justify-end">
                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 font-medium"
                    >
                        Guardar Cambios
                    </button>
                </div>
            </form>

            {lesson.status === "completed" && (
                <ReportGenerator
                    studentName={student.name}
                    topic={content.name}
                    notes={lesson.notes || ""}
                    isFirstClass={lesson.isFirstClass || false}
                />
            )}
        </main>
    );
}
