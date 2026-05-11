"use client";

import { useState, useRef } from "react";
import { generateOralActivities } from "@/app/actions";

interface OralActivitiesGeneratorProps {
    studentName: string;
    spanishLevel: string;
    topic: string;
    durationMinutes: number;
    onUseActivities: (text: string) => void;
}

export function OralActivitiesGenerator({
    studentName,
    spanishLevel,
    topic,
    durationMinutes,
    onUseActivities,
}: OralActivitiesGeneratorProps) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [officialMaterial, setOfficialMaterial] = useState("");
    const [result, setResult] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    async function handleGenerate() {
        setIsLoading(true);
        setResult("");
        try {
            const generated = await generateOralActivities(
                studentName,
                spanishLevel,
                topic,
                durationMinutes,
                officialMaterial,
            );
            setResult(generated);
        } catch (error) {
            console.error(error);
            alert("Hubo un error al generar las actividades.");
        } finally {
            setIsLoading(false);
        }
    }

    function handleUse() {
        onUseActivities(result);
    }

    return (
        <div className="mt-2 bg-purple-50 rounded-lg border border-purple-200 dark:bg-purple-900/20 dark:border-purple-700 overflow-hidden">
            {/* Header / toggle */}
            <button
                type="button"
                onClick={() => setIsExpanded((v) => !v)}
                className="w-full flex justify-between items-center px-4 py-3 text-left hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
            >
                <div>
                    <span className="font-semibold text-purple-800 dark:text-purple-200">
                        ✨ Generar actividades orales con IA
                    </span>
                    <span className="ml-2 text-xs text-purple-600 dark:text-purple-400 font-normal">
                        (Opcional)
                    </span>
                </div>
                <span className="text-purple-500 text-sm">
                    {isExpanded ? "▲ Cerrar" : "▼ Abrir"}
                </span>
            </button>

            {isExpanded && (
                <div className="px-4 pb-4 space-y-4">
                    <p className="text-xs text-purple-600 dark:text-purple-400">
                        La IA diseñará actividades orales para cubrir los{" "}
                        <strong>{durationMinutes} min</strong> de clase, adaptadas al nivel{" "}
                        <strong>{spanishLevel}</strong> de {studentName} y al tema{" "}
                        <strong>{topic}</strong>.
                    </p>

                    {/* Official material input */}
                    <div>
                        <label className="block text-sm font-medium mb-1 text-purple-800 dark:text-purple-200">
                            Material oficial{" "}
                            <span className="text-purple-500 font-normal">(Opcional — pega el contenido aquí)</span>
                        </label>
                        <textarea
                            value={officialMaterial}
                            onChange={(e) => setOfficialMaterial(e.target.value)}
                            rows={4}
                            placeholder="Pega aquí el material oficial de la clase: vocabulario, gramática, texto del libro, etc."
                            className="w-full border rounded p-2 text-sm dark:bg-gray-800 dark:border-gray-700 focus:ring-2 focus:ring-purple-400 outline-none"
                        />
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="button"
                            onClick={handleGenerate}
                            disabled={isLoading}
                            className="bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700 disabled:opacity-50 font-medium transition-colors shadow-sm text-sm"
                        >
                            {isLoading ? "Generando..." : "Generar actividades"}
                        </button>
                    </div>

                    {result && (
                        <div className="space-y-3 animate-in fade-in duration-300">
                            <label className="block text-sm font-medium text-purple-800 dark:text-purple-200">
                                Actividades generadas — puedes editarlas antes de usarlas:
                            </label>
                            <textarea
                                value={result}
                                onChange={(e) => setResult(e.target.value)}
                                rows={14}
                                className="w-full border rounded p-3 bg-white dark:bg-gray-800 dark:border-gray-700 text-gray-800 dark:text-gray-200 text-sm leading-relaxed focus:ring-2 focus:ring-purple-500 outline-none"
                            />
                            <div className="flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={handleGenerate}
                                    disabled={isLoading}
                                    className="border border-purple-300 text-purple-700 px-4 py-2 rounded-lg hover:bg-purple-50 dark:border-purple-600 dark:text-purple-300 dark:hover:bg-purple-900/30 font-medium transition-colors text-sm"
                                >
                                    Regenerar
                                </button>
                                <button
                                    type="button"
                                    onClick={handleUse}
                                    className="bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700 font-medium transition-colors shadow-sm text-sm"
                                >
                                    Usar estas actividades
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
