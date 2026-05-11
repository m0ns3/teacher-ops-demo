"use client";

import { useFormStatus } from "react-dom";
import { createStudent } from "../../actions";
import Link from "next/link";

function SubmitButton() {
    const { pending } = useFormStatus();

    return (
        <button
            type="submit"
            disabled={pending}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        >
            {pending ? "Guardando..." : "Guardar Alumno"}
        </button>
    );
}

export default function NewStudentPage() {
    return (
        <main className="p-6 max-w-4xl mx-auto dark:bg-gray-900 dark:text-white">
            <Link href="/students" className="text-blue-600 hover:underline mb-4 inline-block dark:text-white">
                &larr; Volver a alumnos
            </Link>
            <h1 className="text-2xl font-bold mb-6">Nuevo Alumno</h1>
            <form action={createStudent} className="space-y-4 max-w-lg">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-1">Nombre</label>
                    <input type="text" name="name" id="name" required className="w-full border rounded p-2 dark:bg-gray-800 dark:border-gray-700" />
                </div>
                <div>
                    <label htmlFor="company" className="block text-sm font-medium mb-1">Empresa</label>
                    <input type="text" name="company" id="company" required className="w-full border rounded p-2 dark:bg-gray-800 dark:border-gray-700" />
                </div>
                <div>
                    <label htmlFor="industry" className="block text-sm font-medium mb-1">Industria</label>
                    <input type="text" name="industry" id="industry" required className="w-full border rounded p-2 dark:bg-gray-800 dark:border-gray-700" />
                </div>
                <div>
                    <label htmlFor="role" className="block text-sm font-medium mb-1">Rol</label>
                    <input type="text" name="role" id="role" required className="w-full border rounded p-2 dark:bg-gray-800 dark:border-gray-700" />
                </div>
                <div>
                    <label htmlFor="country" className="block text-sm font-medium mb-1">País</label>
                    <input type="text" name="country" id="country" required className="w-full border rounded p-2 dark:bg-gray-800 dark:border-gray-700" />
                </div>
                <div>
                    <label htmlFor="spanish_level" className="block text-sm font-medium mb-1">Nivel de Español</label>
                    <input type="text" name="spanish_level" id="spanish_level" required className="w-full border rounded p-2 dark:bg-gray-800 dark:border-gray-700" />
                </div>
                <div>
                    <label htmlFor="first_class_date" className="block text-sm font-medium mb-1">Fecha Primera Clase</label>
                    <input type="date" name="first_class_date" id="first_class_date" required className="w-full border rounded p-2 dark:bg-gray-800 dark:border-gray-700" />
                </div>
                <div>
                    <label htmlFor="last_class_taken_date" className="block text-sm font-medium mb-1">Fecha de la última clase tomada</label>
                    <input type="date" name="last_class_taken_date" id="last_class_taken_date" required className="w-full border rounded p-2 dark:bg-gray-800 dark:border-gray-700" />
                </div>
                <div>
                    <label htmlFor="notes_global" className="block text-sm font-medium mb-1">Notas Globales</label>
                    <textarea name="notes_global" id="notes_global" className="w-full border rounded p-2 dark:bg-gray-800 dark:border-gray-700" rows={4}></textarea>
                </div>
                <SubmitButton />
            </form>
        </main>
    );
}
