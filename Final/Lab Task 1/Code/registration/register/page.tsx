"use client";

import { useState } from "react";
import {
  initialCourses,
  student,
  MAX_CREDITS,
  MAX_SEATS,
} from "../data";

type Course = (typeof initialCourses)[number];

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(
    initialCourses.map((c) => ({ ...c }))
  );
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const totalCredits = registered.reduce(
    (sum, c) => sum + c.credits, 0
  );

  function takeCourse(code: string) {
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    //1.Duplicate check
    if (registered.some((c) => c.code === code)) {
      setSuccess(false);
      setMessage(`You have already taken ${code}.`);
      return;
    }
    
    //2.Prerequisite check
    const eligible = course.prereq.every((p) =>
      student.completed.includes(p)
    );
    if (!eligible) {
      const missing = course.prereq.find(
        (p) => !student.completed.includes(p)
      );
      setSuccess(false);
      setMessage(`Prerequisite not completed: ${missing}.`);
      return;
    }
    //3.Seat limit check
    if (course.enrolled >= MAX_SEATS) {
      setSuccess(false);
      setMessage(`${code} is FULL.`);
      return;
    }
    //4.Credit limit check
    if (totalCredits + course.credits > MAX_CREDITS) {
      setSuccess(false);
      setMessage(`Credit limit is ${MAX_CREDITS}.`);
      return;
    }
    //Registration Successful
    setRegistered((prev) => [...prev, course]);
    setCourses((prev) =>
      prev.map((c) =>
        c.code === code ? { ...c, enrolled: c.enrolled + 1 } : c
      )
    );

    setSuccess(true);
    setMessage(`${code} registered successfully.`);
  }

  function dropCourse(code: string) {
    const course = registered.find((c) => c.code === code);
    if (!course) return;

    setRegistered((prev) => prev.filter((c) => c.code !== code));
    setCourses((prev) =>
      prev.map((c) =>
        c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c
      )
    );

    setSuccess(true);
    setMessage(`${code} dropped successfully.`);
  }

  const buttonStyle = {
    color: "white",
    border: "none",
    borderRadius: "5px",
    padding: "8px 15px",
    cursor: "pointer",
  } as const;

  return (
    <div style={{ padding: "30px", maxWidth: "1100px", margin: "auto" }}>
      <h1>Course Registration</h1>
      <hr />

      <h2>Student Information</h2>
      <p><b>Name:</b> {student.name}</p>
      <p><b>Student ID:</b> {student.id}</p>
      <p><b>Completed Courses:</b> {student.completed.join(", ")}</p>

      <hr />

      <h2>Available Courses</h2>

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", minWidth: "850px", borderCollapse: "collapse", textAlign: "left" }}>
          <thead>
            <tr>
              <th>Course Code</th>
              <th>Course Name</th>
              <th>Credits</th>
              <th>Prerequisite</th>
              <th>Seats</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <tr key={c.code}>
                <td>{c.code}</td>
                <td>{c.name}</td>
                <td>{c.credits}</td>
                <td>{c.prereq.join(", ") || "None"}</td>
                <td>{c.enrolled}/{MAX_SEATS}</td>
                <td style={{ color: c.enrolled >= MAX_SEATS ? "red" : "green" }}>
                  {c.enrolled >= MAX_SEATS ? "FULL" : "Available"}
                </td>
                <td>
                  <button
                    onClick={() => takeCourse(c.code)}
                    style={{ ...buttonStyle, backgroundColor: "#2563eb" }}
                  >
                    Take
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {message && (
        <p style={{
          padding: "12px",
          backgroundColor: success ? "#dcfce7" : "#fee2e2",
          color: success ? "green" : "red",
          borderRadius: "5px",
        }}>
          {message}
        </p>
      )}

      <hr />

      {/* Registered Courses */}
      <div style={{
        border: "1px solid #ddd",
        borderRadius: "6px",
        padding: "20px",
        marginTop: "20px",
      }}>
        <h2>Registered Courses</h2>

        {registered.length === 0 ? (
          <p style={{ color: "#666" }}>No courses registered yet.</p>
        ) : (
          registered.map((c) => (
            <div key={c.code} style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "10px",
              marginBottom: "10px",
              backgroundColor: "#f9fafb",
              border: "1px solid #ddd",
              borderRadius: "5px",
            }}>
              <div>
                <b>{c.code}</b> - {c.name}
                <p style={{ margin: "5px 0" }}>{c.credits} Credits</p>
              </div>

              <button
                onClick={() => dropCourse(c.code)}
                style={{ ...buttonStyle, backgroundColor: "#dc2626" }}
              >
                Drop
              </button>
            </div>
          ))
        )}

        <div style={{
          marginTop: "15px",
          padding: "12px",
          backgroundColor: "#eff6ff",
          borderRadius: "5px",
        }}>
          <b>Total Credits: {totalCredits} / {MAX_CREDITS}</b>
        </div>
      </div>
    </div>
  );
}