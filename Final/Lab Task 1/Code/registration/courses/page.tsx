import Link from "next/link";

import {
  initialCourses,
  MAX_SEATS,
} from "../data";

export default function Courses() {
  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "1100px",
        margin: "auto",
      }}
    >
      <h1>Offered Courses</h1>

      <p>All courses offered this semester.</p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "15px",
        }}
      >
        {initialCourses.map((course) => (
          <div
            key={course.code}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              borderRadius: "5px",
            }}
          >
            <h3 style={{ color: "#2563eb" }}>
              {course.code}
            </h3>

            <p>{course.name}</p>

            <p>Credits: {course.credits}</p>

            <p>
              Prerequisite:{" "}
              {course.prereq.length > 0
                ? course.prereq.join(", ")
                : "None"}
            </p>

            <p>Enrolled: {course.enrolled}/{MAX_SEATS}</p>

            <p
              style={{
                color: course.enrolled >= MAX_SEATS ? "red" : "green",
              }}
            >
              {course.enrolled >= MAX_SEATS ? "FULL" : "Available"}
            </p>

            <Link
              href={`/registration/courses/${course.code.replace(" ", "-")}`}
              style={{
                display: "inline-block",
                backgroundColor: "#2563eb",
                color: "white",
                padding: "8px 14px",
                borderRadius: "5px",
                textDecoration: "none",
                fontSize: "14px",
              }}
            >
              View Details
            </Link>
          </div>
        ))}
      </div>

      <br />

      <Link href="/registration">
        Back to Home
      </Link>
    </div>
  );
}