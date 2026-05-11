"use client";

import { useState } from "react";
import { generateLessonReport } from "@/app/actions";

interface ReportGeneratorProps {
    studentName: string;
    topic: string;
    notes: string;
    isFirstClass: boolean;
}

export function ReportGenerator({ studentName, topic, notes, isFirstClass }: ReportGeneratorProps) {
    const [report, setReport] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    async function handleGenerate() {
        setIsLoading(true);
        try {
            const generated = await generateLessonReport(studentName, topic, notes, isFirstClass);
            setReport(generated);
        } catch (error) {
            console.error(error);
            alert("Hubo un error al generar el reporte.");
        } finally {
            setIsLoading(false);
        }
    }

    function handleCopy() {
        navigator.clipboard.writeText(report);
        alert("Reporte copiado al portapapeles.");
    }

    return (
        <div className="mt-8 bg-green-50 p-6 rounded-lg border border-green-200 dark:bg-green-900/20 dark:border-green-800">
            <div className="flex justify-between items-center mb-4">
                <div>
                    <h3 className="text-xl font-bold text-green-800 dark:text-green-200">Reporte de Clase</h3>
                    <p className="text-sm text-green-700 dark:text-green-300 mt-1">Generado automáticamente por IA basado en las notas de la clase.</p>
                </div>
                <button
                    onClick={handleGenerate}
                    disabled={isLoading}
                    className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50 font-medium transition-colors shadow-sm"
                >
                    {isLoading ? "Generando..." : "Crear reporte"}
                </button>
            </div>

            {report && (
                <div className="mt-6 space-y-4 animate-in fade-in duration-300">
                    <label className="block text-sm font-medium text-green-800 dark:text-green-200">Revisar y editar reporte:</label>
                    <textarea
                        value={report}
                        onChange={(e) => setReport(e.target.value)}
                        rows={15}
                        className="w-full border rounded p-3 bg-white dark:bg-gray-800 dark:border-gray-700 text-gray-800 dark:text-gray-200 text-sm leading-relaxed focus:ring-2 focus:ring-green-500 outline-none"
                    ></textarea>
                    <div className="flex justify-end">
                        <button
                            onClick={handleCopy}
                            className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-700 font-medium transition-colors shadow-sm"
                        >
                            Copiar Reporte
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
