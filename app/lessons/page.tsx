import { getLessons, getStudents } from "@/app/actions";
import Link from "next/link";
import { format } from "date-fns";
import { es } from "date-fns/locale";

type Props = {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function LessonsPage(props: Props) {
  const searchParams = props.searchParams ? await props.searchParams : {};
  const showSuccess = searchParams?.success === "true";
  const lessons = await getLessons();
  const students = await getStudents();

  return (
    <main className="p-6 max-w-7xl mx-auto dark:bg-gray-900 dark:text-white">
      <Link href="/" className="text-blue-600 hover:underline mb-4 inline-block dark:text-white">
        &larr; Volver al inicio
      </Link>
      {showSuccess && (
        <div className="mb-6 p-4 bg-green-100 text-green-800 rounded-lg dark:bg-green-900/30 dark:text-green-200 border border-green-200 dark:border-green-800 flex justify-between items-center">
          <span>Lección guardada exitosamente.</span>
          <Link href="/lessons" className="text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-200 text-sm font-medium">
            Ocultar
          </Link>
        </div>
      )}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Lecciones</h1>
        <Link
          href="/lessons/new"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Nueva Lección
        </Link>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Fecha</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Alumno</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Tema</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Estado</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Acciones</th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            {lessons.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-4 text-center text-gray-500">No hay lecciones registradas.</td>
              </tr>
            ) : (
              lessons.map((lesson) => (
                <tr key={lesson.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    <div className="font-medium whitespace-nowrap">
                      {format(new Date(lesson.date), "dd MMM yyyy", { locale: es })}
                    </div>
                    <div className="text-gray-500 dark:text-gray-400 mt-1">
                      {format(new Date(lesson.date), "HH:mm")} - {format(new Date(new Date(lesson.date).getTime() + (lesson.duration || 60) * 60000), "HH:mm")}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {lesson.student.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900 dark:text-white truncate max-w-xs">
                    {lesson.content.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${lesson.status === "completed"
                      ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                      : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                      }`}>
                      {lesson.status === "completed" ? "Dada" : "Por darse"}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <Link href={`/students/${lesson.studentId}/lesson/${lesson.id}`} className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 mr-4">
                      Ver/Editar
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}