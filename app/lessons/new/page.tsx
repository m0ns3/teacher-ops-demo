'use client';

import { getStudents } from "@/app/actions";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { type Student } from "@/db/schema";
import Link from "next/link";

export default function NewLessonPage() {
    const [students, setStudents] = useState<Student[]>([]);
    const router = useRouter();

    useEffect(() => {
        getStudents().then((data) => setStudents(data));
    }, []);

    const handleStudentChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const studentId = e.target.value;
        if (studentId) {
            router.push(`/students/${studentId}/lesson`);
        }
    };

    return (
        <main className="p-6 max-w-xl mx-auto dark:bg-gray-900 dark:text-white">
            <Link href="/lessons" className="text-blue-600 hover:underline mb-4 inline-block dark:text-white">
                &larr; Volver a lecciones
            </Link>
            <h1 className="text-2xl font-bold mb-6">Nueva Lección</h1>
            <div className="bg-white p-6 rounded-lg shadow dark:bg-gray-800">
                <label className="block text-sm font-medium mb-2">Selecciona un alumno para la nueva lección:</label>
                <select
                    className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
                    onChange={handleStudentChange}
                    defaultValue=""
                >
                    <option value="" disabled>-- Seleccionar Alumno --</option>
                    {students.map((student) => (
                        <option key={student.id} value={student.id}>
                            {student.name}
                        </option>
                    ))}
                </select>
            </div>
        </main>
    );
}
