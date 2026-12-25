
import { useState } from "react";
import { Link } from "react-router-dom";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = (e) => {
    e.preventDefault();
    alert("Signup UI is working!");
  };

  return (
    <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light py-4">
      <div className="card shadow border-0 p-4" style={{ maxWidth: "480px", width: "100%" }}>

        <div className="text-center mb-4">
          <div className="bg-primary text-white rounded-3 d-inline-flex p-3 mb-3">
            <i className="bi bi-person-plus-fill fs-3"></i>
          </div>

          <h3 className="fw-bold">Create Account</h3>
          <p className="text-secondary">
            Register to access Employee Management System
          </p>
        </div>

        <form onSubmit={handleSignup}>

          <div className="mb-3">
            <label className="form-label fw-semibold">Full Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Email Address</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <div className="input-group">
              <input
                type={showPassword ? "text" : "password"}
                className="form-control"
                placeholder="Create a password"
                required
                minLength={8}
              />

              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setShowPassword(!showPassword)}
              >
                <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
              </button>
            </div>
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">Confirm Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Confirm your password"
              required
              minLength={8}
            />
          </div>

          <button type="submit" className="btn btn-primary w-100 py-2 fw-semibold">
            Create Account
          </button>

        </form>

        <p className="text-center mt-4 mb-0 text-secondary">
          Already have an account?{" "}
          <Link to="/" className="text-decoration-none fw-semibold">
        Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Signup;
