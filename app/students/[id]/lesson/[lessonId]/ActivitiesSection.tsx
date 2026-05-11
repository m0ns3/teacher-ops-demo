"use client";

import { useRef, useState } from "react";
import { OralActivitiesGenerator } from "./OralActivitiesGenerator";

interface ActivitiesSectionProps {
    initialActivities: string;
    studentName: string;
    spanishLevel: string;
    topic: string;
    durationMinutes: number;
    isScheduled: boolean;
}

export function ActivitiesSection({
    initialActivities,
    studentName,
    spanishLevel,
    topic,
    durationMinutes,
    isScheduled,
}: ActivitiesSectionProps) {
    const [activities, setActivities] = useState(initialActivities);

    return (
        <div className="space-y-2">
            <label className="block text-sm font-medium mb-1">Actividades</label>
            <textarea
                name="activities"
                rows={6}
                value={activities}
                onChange={(e) => setActivities(e.target.value)}
                className="w-full border rounded p-2 dark:bg-gray-800 dark:border-gray-700"
                placeholder="Ejercicios y material cubierto..."
            />

            {isScheduled && (
                <OralActivitiesGenerator
                    studentName={studentName}
                    spanishLevel={spanishLevel}
                    topic={topic}
                    durationMinutes={durationMinutes}
                    onUseActivities={(text) => setActivities(text)}
                />
            )}
        </div>
    );
}
