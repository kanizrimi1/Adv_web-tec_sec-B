import { initialCourses, student } from "../../data";
import { notFound } from "next/navigation";

export default async function CourseDetails({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;

  const course = initialCourses.find(
    (c) => c.code.replace(" ", "-") === code
  );

  if (!course) notFound();

  const eligible = course.prereq.every((p) =>
    student.completed.includes(p)
  );

  const missingPrereq = course.prereq.find(
    (p) => !student.completed.includes(p)
  );

  return (
    <div style={{ padding: "30px", maxWidth: "700px", margin: "auto" }}>
      <div style={{
        border: "1px solid #ddd",
        borderRadius: "6px",
        padding: "20px",
      }}>
        <h1>Course Details</h1>

        <h2 style={{ color: "#2563eb" }}>{course.name}</h2>

        <p><b>Course Code:</b> {course.code}</p>
        <p><b>Course Name:</b> {course.name}</p>
        <p><b>Credits:</b> {course.credits}</p>
        <p>
          <b>Prerequisite:</b>{" "}
          {course.prereq.join(", ") || "None"}
        </p>
        <p><b>Enrolled:</b> {course.enrolled}/40</p>

        <p style={{
          color: eligible ? "green" : "red",
          fontWeight: "bold",
          backgroundColor: eligible ? "#dcfce7" : "#fee2e2",
          padding: "10px",
          borderRadius: "5px",
        }}>
          {eligible
            ? "Eligible"
            : `Not eligible: missing ${missingPrereq}`}
        </p>
      </div>
    </div>
  );
}