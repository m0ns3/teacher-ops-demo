import { getStudentWithLastLesson, createLesson } from "@/app/actions";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function CurrentLessonPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const data = await getStudentWithLastLesson(id);

    if (!data) {
        redirect("/students");
    }

    const { student, lastLesson } = data;

    // Defaults for C1 (Previous Lesson)
    // If there is a last lesson, C1 topic is the *Topic* of that last lesson (C2 of last lesson).
    // Schema says: "previousTopic" and "previousTeacher".
    // But wait, "C1... is the topic of previous lesson".
    // The topic of the previous lesson is stored in its `content.name`.
    // And the teacher? We don't have a teacher table, maybe it's the logged in user?
    // Or maybe we just use "Agathe" as default or pull from somewhere?
    // The prompt says: "C1... is the topic of previous lesson and name's teacher".
    // I will use lastLesson.content.name for previous topic.
    // For teacher, since we don't have auth/teacher field, I'll leaving it empty or defaulting if I can.
    // The seed data had `previousTeacher: "Agathe"`. I'll assume it's manual input or fixed for now.

    // Also "C2... is topic for the current lesson, and at the same time is the homework assigned by this previous teacher."
    // So the C2 *default* value should be the `homeworkSuggested` from the lastLesson?
    // "Plan para la siguiente clase" (homeworkSuggested of current lesson) -> becomes C2 of next lesson?

    // Let's assume:
    // C1 Topic = lastLesson.content.name
    // C1 Teacher = ??? (We'll make it an input, maybe pre-fill "Agathe")
    // C2 Topic (Current) = lastLesson.homeworkSuggested (The plan from previous lesson)

    const previousTopicDefault = lastLesson?.content?.name || "Sin clase anterior";
    // Actually, wait. "C1 is the topic of previous lesson".
    // If I am teaching Lesson N.
    // Lesson N-1 had a Topic (Content N-1) and a Plan (Homework N-1).
    // C1 for Lesson N is Topic N-1.
    // C2 for Lesson N is Topic N (which should match Homework N-1).

    const c1TopicDefault = lastLesson?.content?.name || "";
    // We don't store "Teacher" per lesson in the schema currently?
    // Wait, `lessons` table HAS `previousTeacher`.
    // So we can assume `previousTeacher` for THIS lesson is whoever taught the LAST lesson.
    // But we don't store who taught the last lesson explicitly as a "teacher" field, ONLY `previousTeacher` (who taught the lesson BEFORE the last one).
    // This seems like a schema gap.
    // However, I will just provide inputs.

    const c2Default = lastLesson?.homeworkSuggested || "";

    const now = new Date();
    const dateStr = now.toISOString().split("T")[0]; // YYYY-MM-DD
    const hourStr = now.toTimeString().split(" ")[0].substring(0, 5); // HH:MM
    const oneHourLater = new Date(now.getTime() + 60 * 60 * 1000);
    const endHourStr = oneHourLater.toTimeString().split(" ")[0].substring(0, 5);

    return (
        <main className="p-6 max-w-4xl mx-auto dark:bg-gray-900 dark:text-white">
            <Link href="/lessons" className="text-blue-600 hover:underline mb-4 inline-block dark:text-white">
                &larr; Volver a lecciones
            </Link>

            <div className="flex justify-between items-start mb-6">
                <div>
                    <h1 className="text-2xl font-bold">Lección Actual</h1>
                    {/* Date/Time Display (Dynamic based on input if possible, or just static for now) */}
                </div>
                <div className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full font-semibold text-sm dark:bg-yellow-900 dark:text-yellow-200">
                    Por darse
                </div>
            </div>

            <div className="bg-gray-100 p-4 rounded-lg mb-6 dark:bg-gray-800">
                <h2 className="text-xl font-semibold mb-2">Información del Alumno</h2>
                <div className="grid grid-cols-2 gap-4">
                    <p><strong>Nombre:</strong> {student.name}</p>
                    <p><strong>Empresa:</strong> {student.company}</p>
                    <p><strong>Rol:</strong> {student.role}</p>
                    <p><strong>Nivel actual:</strong> {student.spanishLevel}</p>
                    <p><strong>País:</strong> {student.country}</p>
                </div>
            </div>

            <form action={createLesson} className="space-y-6">
                <input type="hidden" name="student_id" value={student.id} />

                {/* Date and Time Inputs */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Fecha</label>
                        <input
                            type="date"
                            name="date"
                            defaultValue={dateStr}
                            required
                            className="w-full border rounded p-2 dark:bg-gray-800 dark:border-gray-700"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Hora Inicio</label>
                        <input
                            type="time"
                            name="time"
                            defaultValue={hourStr}
                            required
                            className="w-full border rounded p-2 dark:bg-gray-800 dark:border-gray-700"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Hora Fin</label>
                        <input
                            type="time"
                            name="end_time"
                            defaultValue={endHourStr}
                            required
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
                                defaultValue={c1TopicDefault}
                                className="w-full border rounded p-2 dark:bg-gray-800 dark:border-gray-700"
                                placeholder="Tema de la lección anterior"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Profesor Anterior</label>
                            <input
                                type="text"
                                name="previous_teacher"
                                defaultValue="Agathe"
                                className="w-full border rounded p-2 dark:bg-gray-800 dark:border-gray-700"
                                placeholder="Nombre del profesor"
                            />
                        </div>
                    </div>

                    {/* C2 Information */}
                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">C2 (Tema Actual / Tarea asignada)</label>
                        <input
                            type="text"
                            name="topic"
                            defaultValue={c2Default}
                            required
                            className="w-full border rounded p-2 dark:bg-gray-800 dark:border-gray-700"
                            placeholder="Tema de hoy"
                        />
                        <p className="text-xs text-gray-500 mt-1">Este es el tema de hoy y la tarea que se asignó la clase pasada.</p>
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">Link (Material Oficial) <span className="text-gray-500 font-normal">(Opcional)</span></label>
                        <input
                            type="url"
                            name="link"
                            className="w-full border rounded p-2 dark:bg-gray-800 dark:border-gray-700"
                            placeholder="https://..."
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Actividades</label>
                        <textarea
                            name="activities"
                            rows={6}
                            className="w-full border rounded p-2 dark:bg-gray-800 dark:border-gray-700"
                            placeholder="Ejercicios y material cubierto..."
                        ></textarea>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Notas (Conversación)</label>
                        <textarea
                            name="notes"
                            rows={6}
                            className="w-full border rounded p-2 dark:bg-gray-800 dark:border-gray-700"
                            placeholder="Notas tomadas durante la clase..."
                        ></textarea>
                    </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 dark:bg-blue-900/20 dark:border-blue-700">
                    <label className="block text-sm font-semibold mb-1 text-blue-800 dark:text-blue-200">Plan para la siguiente clase</label>
                    <input
                        type="text"
                        name="homework_suggested"
                        required
                        className="w-full border rounded p-2 dark:bg-gray-800 dark:border-gray-700"
                        placeholder="Tema sugerido para la próxima lección (Solo uno)"
                    />
                    <p className="text-xs text-blue-600 dark:text-blue-300 mt-1">
                        Asigna UN SOLO tema. Debe existir en la base de conocimientos. No inventar temas.
                    </p>
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Ideas para siguientes clases</label>
                    <textarea
                        name="next_class_ideas"
                        rows={3}
                        className="w-full border rounded p-2 dark:bg-gray-800 dark:border-gray-700"
                        placeholder="Temas para revisar o aprender en el futuro..."
                    ></textarea>
                </div>

                <div className="flex justify-end">
                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 font-medium"
                    >
                        Guardar Lección
                    </button>
                </div>
            </form>
        </main>
    );
}
