import Link from "next/link";
import { notFound } from "next/navigation";
import { getStudent } from "../../actions";

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function StudentDetailsPage({ params }: PageProps) {
    const { id } = await params;
    const student = await getStudent(id);

    if (!student) {
        notFound();
    }

    return (
        <main className="p-6 max-w-4xl mx-auto dark:bg-gray-900 dark:text-white">
            <Link href="/students" className="text-blue-600 hover:underline mb-4 inline-block dark:text-white">
                &larr; Volver a la lista
            </Link>

            <div className="bg-white shadow rounded-lg p-6 dark:bg-gray-800 dark:text-white">
                <div className="border-b pb-4 mb-4">
                    <h1 className="text-2xl font-bold">{student.name}</h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        {student.company} · {student.industry}
                    </p>
                    <div className="mt-4">
                        <Link
                            href={`/students/${id}/lesson`}
                            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 inline-block font-medium dark:bg-green-700 dark:hover:bg-green-800"
                        >
                            Comenzar Lección
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <h3 className="text-lg font-semibold mb-2">Información Profesional</h3>
                        <div className="space-y-2">
                            <p><span className="font-medium">Cargo:</span> {student.role}</p>
                            <p><span className="font-medium">País:</span> {student.country}</p>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-2">Información Académica</h3>
                        <div className="space-y-2">
                            <p><span className="font-medium">Nivel de Español:</span> {student.spanishLevel}</p>
                            <p><span className="font-medium">Fecha de Inicio:</span> {student.firstClassDate}</p>
                            <p><span className="font-medium">Fecha de última clase:</span> {student.lastClassTakenDate}</p>
                        </div>
                    </div>

                    <div className="md:col-span-2">
                        <h3 className="text-lg font-semibold mb-2">Notas Globales</h3>
                        <p className="text-gray-700 whitespace-pre-wrap dark:text-gray-400">
                            {student.notesGlobal || "No hay notas globales registradas."}
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
}
