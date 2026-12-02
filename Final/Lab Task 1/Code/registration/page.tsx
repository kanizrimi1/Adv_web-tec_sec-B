import Link from "next/link";

import {
  student,
  MAX_CREDITS,
  MAX_SEATS,
} from "./data";

export default function Home() {
  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "1100px",
        margin: "auto",
      }}
    >
      <div style={{ textAlign: "center" }}>
  <h1>AIUB Course Registration System</h1>
  <p>Welcome to AIUB Course Registration Portal.</p>
</div>
      <hr />

      {/* Student Information and Completed Courses */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          marginTop: "25px",
        }}
      >
        {/* Student Information Card */}

        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            borderRadius: "6px",
            backgroundColor: "white",
          }}
        >
          <h2>Student Information</h2>

          <p>
            <b>Name:</b> {student.name}
          </p>

          <p>
            <b>Student ID:</b> {student.id}
          </p>
        </div>

        {/* Completed Courses Card */}

        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            borderRadius: "6px",
            backgroundColor: "white",
          }}
        >
          <h2>Completed Courses</h2>

          <ul>
            {student.completed.map((course) => (
              <li key={course}>{course}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Registration Rules Card */}

      <div
        style={{
          border: "1px solid #ddd",
          padding: "20px",
          borderRadius: "6px",
          backgroundColor: "white",
          marginTop: "20px",
        }}
      >
        <h2>Registration Rules:</h2>

        <ol>
          <li>
            1.A student cannot register for the same course twice.
          </li>

          <li>
            2.All prerequisites must be completed before taking a course.
          </li>

          <li>
            3.Maximum seat limit is {MAX_SEATS} students per course.
          </li>

          <li>
            4.Maximum credit limit is {MAX_CREDITS} credits.
          </li>
        </ol>
      </div>

      {/* Navigation Section */}

      <div style={{ marginTop: "30px" }}>
        <h2>Start Your Registration</h2>

        <Link
          href="/registration/courses"
          style={{
            display: "inline-block",
            backgroundColor: "#2563eb",
            color: "white",
            padding: "12px 20px",
            borderRadius: "5px",
            textDecoration: "none",
            marginRight: "10px",
            fontWeight: "bold",
          }}
        >
          View Courses 
        </Link>

        <Link
          href="/registration/register"
          style={{
            display: "inline-block",
            backgroundColor: "green",
            color: "white",
            padding: "12px 20px",
            borderRadius: "5px",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          Start Registration 
        </Link>
      </div>
    </div>
  );
}