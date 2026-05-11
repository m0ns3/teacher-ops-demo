import Link from "next/link";

export default function Home() {
  return (
    <main className="p-6 max-w-3xl mx-auto dark:bg-gray-900 dark:text-white">
      <h1 className="text-2xl font-bold mb-4">Teacher Ops – MVP</h1>
      <p className="mb-6">
        Sistema interno para gestión de alumnos y preparación de clases.
      </p>

      <div className="space-y-4">
        <Link
          href="/students"
          className="block p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
        >
          <div className="font-semibold text-lg">Gestionar Alumnos</div>
          <p className="text-sm text-gray-500">Ver lista de alumnos, crear nuevos alumnos y ver detalles.</p>
        </Link>
        <Link
          href="/lessons"
          className="block p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-800"
        >
          <div className="font-semibold text-lg">Lecciones</div>
          <p className="text-sm text-gray-500">Ver todas las lecciones, crear nuevas y gestionar estados.</p>
        </Link>
      </div>
    </main>
  );
}