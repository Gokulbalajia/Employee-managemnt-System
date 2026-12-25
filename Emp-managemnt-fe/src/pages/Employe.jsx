
import { useState } from "react";
import { Link } from "react-router-dom";

function Employees() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");

  const [employees, setEmployees] = useState([
    { id: 1, name: "Arun Kumar", email: "arun@gmail.com", phone: "9876543210", department: "IT", role: "Employee" },
    { id: 2, name: "Priya Sharma", email: "priya@gmail.com", phone: "9876543211", department: "HR", role: "HR" },
    { id: 3, name: "Rahul Raj", email: "rahul@gmail.com", phone: "9876543212", department: "Finance", role: "Employee" },
    { id: 4, name: "Divya S", email: "divya@gmail.com", phone: "9876543213", department: "IT", role: "Employee" },
    { id: 5, name: "Karthik M", email: "karthik@gmail.com", phone: "9876543214", department: "Sales", role: "Employee" },
  ]);

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.email.toLowerCase().includes(search.toLowerCase());

    const matchesDepartment =
      department === "All" || emp.department === department;

    return matchesSearch && matchesDepartment;
  });

  const deleteEmployee = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      setEmployees(employees.filter((emp) => emp.id !== id));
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
          <i className="bi bi-speedometer2 me-1"></i> Dashboard
        </Link>
      </nav> */}

      <div className="container-fluid p-4">

        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h3 className="fw-bold">Employees</h3>
            <p className="text-secondary mb-0">
              Manage all employee records
            </p>
          </div>

          <Link to="/add-employee" className="btn btn-primary">
            <i className="bi bi-plus-lg me-2"></i>
            Add Employee
          </Link>
        </div>

        <div className="card border-0 shadow-sm">
          <div className="card-body">

            <div className="row g-3 mb-4">
              <div className="col-md-6">
                <div className="input-group">
                  <span className="input-group-text bg-white">
                    <i className="bi bi-search"></i>
                  </span>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search by name or email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>

              <div className="col-md-3">
                <select
                  className="form-select"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                >
                  <option value="All">All Departments</option>
                  <option value="IT">IT</option>
                  <option value="HR">HR</option>
                  <option value="Finance">Finance</option>
                  <option value="Sales">Sales</option>
                </select>
              </div>

            <select className="form-select" style={{ maxWidth: "180px" }}>
            <option value="">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            </select>

            </div>





            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Employee Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Department</th>
                    <th>Role</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredEmployees.map((emp) => (
                    <tr key={emp.id}>
                      <td>{emp.id}</td>
                      <td className="fw-semibold">{emp.name}</td>
                      <td>{emp.email}</td>
                      <td>{emp.phone}</td>
                      <td>{emp.department}</td>
                      <td>
                        <span className="badge bg-primary-subtle text-primary">
                          {emp.role}
                        </span>
                      </td>

                      <td>
                        <button className="btn btn-sm btn-outline-info me-2">
                         <i className="bi bi-eye"></i>
                        </button>
                        <button className="btn btn-sm btn-outline-primary me-2" title="Edit">
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          title="Delete"
                          onClick={() => deleteEmployee(emp.id)}
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))}

                  {filteredEmployees.length === 0 && (
                    <tr>
                      <td colSpan="7" className="text-center text-secondary py-4">
                        No employees found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>

<nav className="mt-3">
  <ul className="pagination justify-content-end">

    <li className="page-item disabled">
      <button className="page-link">Previous</button>
    </li>

    <li className="page-item active">
      <button className="page-link">1</button>
    </li>

    <li className="page-item">
      <button className="page-link">2</button>
    </li>

    <li className="page-item">
      <button className="page-link">3</button>
    </li>

    <li className="page-item">
      <button className="page-link">Next</button>
    </li>

  </ul>
</nav>

            </div>

            <p className="text-secondary mb-0">
              Showing {filteredEmployees.length} employees
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Employees;
