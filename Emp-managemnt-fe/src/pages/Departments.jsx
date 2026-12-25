
import { useState } from "react";
import { Link } from "react-router-dom";

function Departments() {
  const [departments, setDepartments] = useState([
    { id: 1, name: "Information Technology", code: "IT", employees: 35, manager: "Arun Kumar" },
    { id: 2, name: "Human Resources", code: "HR", employees: 12, manager: "Priya Sharma" },
    { id: 3, name: "Finance", code: "FIN", employees: 18, manager: "Rahul Raj" },
    { id: 4, name: "Sales", code: "SAL", employees: 25, manager: "Divya S" },
  ]);

  const [newDepartment, setNewDepartment] = useState({
    name: "",
    code: "",
    manager: "",
  });

  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const department = {
      id: Date.now(),
      ...newDepartment,
      employees: 0,
    };

    setDepartments([...departments, department]);
    setNewDepartment({ name: "", code: "", manager: "" });
    setShowForm(false);
  };

  const deleteDepartment = (id) => {
    if (window.confirm("Delete this department?")) {
      setDepartments(departments.filter((dept) => dept.id !== id));
    }
  };

  return (
    <div className="container-fluid bg-light min-vh-100">

      {/* <nav className="navbar bg-white shadow-sm px-3 py-3">
        <Link to={"/dashboard"} style={{textDecoration:"none"}}> 
         <span className="navbar-brand fw-bold text-primary">
          <i className="bi bi-people-fill me-2"></i>
          Employee Management
        </span>
        
        </Link>

        <Link to="/dashboard" className="btn btn-outline-primary btn-sm">
          Dashboard
        </Link>
      </nav> */}



<div className="row g-3 mb-4">

    

  <div className="col-md-4">
    <div className="card border-0 shadow-sm p-3">
      <div className="d-flex align-items-center">
        <i className="bi bi-building fs-2 text-primary me-3"></i>
        <div>
          <h6 className="text-muted mb-1">Total Departments</h6>
          <h3 className="fw-bold mb-0">4</h3>
        </div>
      </div>
    </div>
  </div>

  <div className="col-md-4">
    <div className="card border-0 shadow-sm p-3">
      <div className="d-flex align-items-center">
        <i className="bi bi-people fs-2 text-success me-3"></i>
        <div>
          <h6 className="text-muted mb-1">Total Employees</h6>
          <h3 className="fw-bold mb-0">125</h3>
        </div>
      </div>
    </div>
  </div>

  <div className="col-md-4">
    <div className="card border-0 shadow-sm p-3">
      <div className="d-flex align-items-center">
        <i className="bi bi-person-check fs-2 text-warning me-3"></i>
        <div>
          <h6 className="text-muted mb-1">Active Departments</h6>
          <h3 className="fw-bold mb-0">4</h3>
        </div>
      </div>
    </div>
  </div>

</div>

      <div className="container-fluid p-4">

        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h3 className="fw-bold">Departments</h3>
            <p className="text-secondary mb-0">
              Manage company departments
            </p>
          </div>
          

          <button
            className="btn btn-primary"
            onClick={() => setShowForm(!showForm)}
          >
            <i className="bi bi-plus-lg me-2"></i>
            Add Department
          </button>
        </div>

        {showForm && (
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-3">New Department</h5>

              <form onSubmit={handleSubmit}>
                <div className="row g-3">

                  <div className="col-md-4">
                    <label className="form-label">Department Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Department name"
                      value={newDepartment.name}
                      onChange={(e) => setNewDepartment({
                        ...newDepartment,
                        name: e.target.value,
                      })}
                      required
                    />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label">Department Code</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Example: IT"
                      value={newDepartment.code}
                      onChange={(e) => setNewDepartment({
                        ...newDepartment,
                        code: e.target.value,
                      })}
                      required
                    />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label">Department Manager</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Manager name"
                      value={newDepartment.manager}
                      onChange={(e) => setNewDepartment({
                        ...newDepartment,
                        manager: e.target.value,
                      })}
                      required
                    />
                  </div>

                </div>

                <div className="mt-3 text-end">
                  <button type="button" className="btn btn-light border me-2"
                    onClick={() => setShowForm(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Save Department
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="row g-3">
          {departments.map((dept) => (
            <div className="col-md-6 col-lg-4" key={dept.id}>
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body p-4">

                  <div className="d-flex justify-content-between mb-3">
                    <div className="bg-primary-subtle text-primary rounded-3 p-3">
                      <i className="bi bi-building fs-4"></i>
                    </div>

                    <button
                      className="btn btn-sm btn-outline-danger align-self-start"
                      onClick={() => deleteDepartment(dept.id)}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>

                  <h5 className="fw-bold">{dept.name}</h5>
                  <span className="badge bg-primary-subtle text-primary">
                    {dept.code}
                  </span>

                  <hr />

                  <p className="text-secondary mb-2">
                    <i className="bi bi-people me-2"></i>
                    {dept.employees} Employees
                  </p>

                  <p className="text-secondary mb-0">
                    <i className="bi bi-person me-2"></i>
                    Manager: {dept.manager}
                  </p>

                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Departments;
