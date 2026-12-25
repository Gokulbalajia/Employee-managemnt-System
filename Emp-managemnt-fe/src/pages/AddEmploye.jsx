
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function AddEmployee() {
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    salary: "",
    joiningDate: "",
  });

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Employee Details:", employee);
    alert("Employee added successfully!");

    navigate("/employees");
  };

  return (
    <div className="container-fluid bg-light min-vh-100">

      {/* <nav className="navbar bg-white shadow-sm px-3 py-3">
        <span className="navbar-brand fw-bold text-primary">
          <i className="bi bi-people-fill me-2"></i>
          Employee Management
        </span>
        <Link to="/employees" className="btn btn-outline-primary btn-sm">
          <i className="bi bi-arrow-left me-1"></i> Back
        </Link>
      </nav> */}

      <div className="container py-4">
        <div className="mb-4">
          <h3 className="fw-bold">Add New Employee</h3>
          <p className="text-secondary">Enter employee information below</p>
        </div>

        <div className="card border-0 shadow-sm">
          <div className="card-body p-4">

            <form onSubmit={handleSubmit}>
              <div className="row g-3">

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    placeholder="Enter full name"
                    value={employee.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Enter email"
                    value={employee.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    className="form-control"
                    placeholder="Enter phone number"
                    value={employee.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Department</label>
                  <select
                    name="department"
                    className="form-select"
                    value={employee.department}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Department</option>
                    <option value="IT">IT</option>
                    <option value="HR">HR</option>
                    <option value="Finance">Finance</option>
                    <option value="Sales">Sales</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Designation</label>
                  <input
                    type="text"
                    name="designation"
                    className="form-control"
                    placeholder="Enter designation"
                    value={employee.designation}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Salary</label>
                  <input
                    type="number"
                    name="salary"
                    className="form-control"
                    placeholder="Enter salary"
                    value={employee.salary}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold">Joining Date</label>
                  <input
                    type="date"
                    name="joiningDate"
                    className="form-control"
                    value={employee.joiningDate}
                    onChange={handleChange}
                    required
                  />
                </div>

              </div>

              <hr className="my-4" />

              <div className="d-flex justify-content-end gap-2">
                <Link to="/employees" className="btn btn-light border">
                  Cancel
                </Link>

                <button type="submit" className="btn btn-primary">
                  <i className="bi bi-check-circle me-2"></i>
                  Save Employee
                </button>
              </div>

            </form>

          </div>
        </div>
      </div>
    </div>
  );
}

export default AddEmployee;
