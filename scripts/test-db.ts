import { getStudents, getStudentLessonInfo } from "../app/actions";
import { db } from "../db";
import { students } from "../db/schema";

async function main() {
  console.log("Testing database connection...");

  try {
    const allStudents = await getStudents();
    console.log(`Found ${allStudents.length} students.`);
    console.log("First student:", allStudents[0]);

    if (allStudents.length > 0) {
      const firstId = allStudents[0].id;
      const lessonInfo = await getStudentLessonInfo(firstId);
      console.log("Lesson info for first student:", lessonInfo);
    }

    console.log("Database verification successful!");
  } catch (error) {
    console.error("Verification failed:", error);
    process.exit(1);
  }
}

main();
