import Link from "next/link";
import { getStudents } from "../actions";

export default async function StudentsPage() {
  const students = await getStudents();

  return (
    <main className="p-6 max-w-4xl mx-auto dark:bg-gray-900 dark:text-white">
      <Link href="/" className="text-blue-600 hover:underline mb-4 inline-block dark:text-white">
        &larr; Volver al inicio
      </Link>
      <h2 className="text-xl font-semibold mb-4">Alumnos</h2>
      <Link href="/students/new" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 mb-4 inline-block">
        + Nuevo Alumno
      </Link>
      <ul className="space-y-3">
        {students.map((student) => (
          <li
            key={student.id}
            className="p-4 border rounded-lg flex justify-between dark:bg-gray-800 dark:text-white"
          >
            <div>
              <p className="font-medium">{student.name}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {student.company} · Nivel {student.spanishLevel}
              </p>
            </div>
            <Link href={`/students/${student.id}`} className="text-blue-600 hover:underline mb-4 inline-block dark:text-white">
              Ver
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}