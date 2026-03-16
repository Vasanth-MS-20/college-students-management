import { useUser } from "@clerk/react";

export default function HomePage() {
  const { isSignedIn } = useUser();
  return (
    <>
      <div className="container text-center mt-5">
        <h1 className="display-4 fw-bold">
          College Student Management System
        </h1>

        <p className="lead mt-3">
          Manage students, documents, marks and fees easily.
        </p>

        {!isSignedIn && <div className="mt-4">
          <a href="/sign-in" className="btn btn-primary me-3">
            Login
          </a>

          <a href="/sign-up" className="btn btn-success">
            Register
          </a>
        </div>}
      </div>
    </>
  );
}