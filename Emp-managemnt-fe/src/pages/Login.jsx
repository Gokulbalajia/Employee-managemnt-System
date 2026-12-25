
import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light">
      <div className="card shadow border-0 p-4" style={{ maxWidth: "430px", width: "100%" }}>

        <div className="text-center mb-4">
          <div className="bg-primary text-white rounded-3 d-inline-flex p-3 mb-3">
            <i className="bi bi-people-fill fs-3"></i>
          </div>

          <h3 className="fw-bold">Welcome Back!</h3>
          <p className="text-secondary">
            Sign in to your Employee Management account
          </p>
        </div>

        <form onSubmit={(e) => {
          e.preventDefault();
         
        }}>

          <div className="mb-3">
            <label className="form-label fw-semibold">Email Address</label>
            <div className="input-group">
              <span className="input-group-text bg-white">
                <i className="bi bi-envelope"></i>
              </span>
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <div className="input-group">
              <span className="input-group-text bg-white">
                <i className="bi bi-lock"></i>
              </span>

              <input
                type={showPassword ? "text" : "password"}
                className="form-control"
                placeholder="Enter your password"
                required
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

          <div className="d-flex justify-content-between align-items-center mb-4">
            <div className="form-check">
              <input className="form-check-input" type="checkbox" id="remember" />
              <label className="form-check-label" htmlFor="remember">
                Remember me
              </label>
            </div>

            <a href="#forgot" className="text-decoration-none small">
              Forgot password?
            </a>
          </div>

          <Link to={"dashboard"}>
          <button  className="btn btn-primary w-100 py-2 fw-semibold">
            Login
          </button>
          </Link>

        </form>

        <p className="text-center mt-4 mb-0 text-secondary">
          Don't have an account?{" "}
          <Link to="/signup" className="text-decoration-none fw-semibold">
            Create account
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;
