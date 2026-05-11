import { Student, Lesson } from "@/types";

export function generateLessonPrompt(
  student: Student,
  lesson: Lesson,
  content: string,
) {
  const prompt = `Actúa como un profesor experto en ELE para adultos en contexto corporativo.
Trabajas con contenidos predefinidos y debes adaptarlos al nivel, perfil profesional y necesidades del alumno.
No inventes teoría fuera del contenido proporcionado.


Datos del alumno:
- Nombre: ${student.name}
- Empresa: ${student.company}
- Industria: ${student.industry}
- Puesto: ${student.role}
- País de residencia: ${student.country}
- Nivel de español: ${student.spanishLevel}
- ¿Primera clase?: ${lesson.isFirstClass ? "Sí" : "No"}


Continuidad:
- Tema de la clase anterior: ${lesson.previousTopic}
- Tarea sugerida anteriormente: ${lesson.homeworkSuggested}
- Dificultades recurrentes: ${student.notesGlobal || "N/A"}


Duración de la clase: ${lesson.duration} minutos
Ten en cuenta esta duración para ajustar la profundidad y el número de actividades.


Contenido oficial para esta clase (no modificar):


${content}


Usa exclusivamente este contenido como base.
Puedes reorganizarlo, simplificarlo o priorizar partes según el alumno.


Necesito que prepares una propuesta de clase con la siguiente estructura:


1. Objetivo comunicativo claro (1 línea)
2. Warm-up (máx. 5 minutos): Escribe directamente la pregunta o comando inicial para el alumno.
3. Explicación/Práctica guiada:
- Lista directamente las actividades, preguntas o comandos para trabajar el contenido.
- No expliques cómo darlas, escribe lo que el profesor dirá al alumno.
4. Producción libre:
- Una instrucción o pregunta directa conectada al trabajo real del alumno.
5. Sugerencia de tarea para la próxima clase
- Debe ser únicamente un tema existente de la base de conocimientos de goFluent
- Evita asignar un tema que haya sido utilizado en los últimos 6 meses
- Si no hay información suficiente, propone un tema lógico de continuidad


No uses emojis.
No agregues teoría fuera del contenido.
Sé extremadamente conciso y directo: el resultado debe ser lo que el profesor dirá directamente al alumno sin explicaciones metodológicas adicionales.
Puedes usar paréntesis para breves aclaraciones si es estrictamente necesario.
Usa un lenguaje claro y práctico.`;

  return prompt;
}
