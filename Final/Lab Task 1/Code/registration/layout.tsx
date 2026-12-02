import Link from "next/link";

export default function RegistrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>

      <nav
        style={{
          backgroundColor: "#1e3a8a",
          padding: "20px",
          display: "flex",
          gap: "30px",
          alignItems: "center",
        }}
      >

        <Link href="/registration" style={{ color: "white" }}>
          Home
        </Link>

        <Link href="/registration/courses" style={{ color: "white" }}>
          Courses
        </Link>

        <Link
          href="/registration/courses/CSC-2111"
          style={{ color: "white" }}
        >
          Course Details
        </Link>

        <Link href="/registration/register" style={{ color: "white" }}>
          Register
        </Link>

      </nav>

      <main>
        {children}
      </main>

    </div>
  );
}