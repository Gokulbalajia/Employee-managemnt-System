
import { Link } from "react-router-dom";

function Dashboard() {
  const stats = [
    {
      title: "Total Employees",
      count: "125",
      icon: "bi-people-fill",
      color: "primary",
    },
    {
      title: "Departments",
      count: "08",
      icon: "bi-building",
      color: "success",
    },
    {
      title: "HR Members",
      count: "12",
      icon: "bi-person-badge-fill",
      color: "warning",
    },
    {
      title: "Active Employees",
      count: "118",
      icon: "bi-person-check-fill",
      color: "info",
    },
  ];

  const employees = [
    { name: "Arun Kumar", email: "arun@gmail.com", department: "IT", role: "Employee" },
    { name: "Priya Sharma", email: "priya@gmail.com", department: "HR", role: "HR" },
    { name: "Rahul Raj", email: "rahul@gmail.com", department: "Finance", role: "Employee" },
    { name: "Divya S", email: "divya@gmail.com", department: "IT", role: "Employee" },
  ];

  return (
    <div className="container-fluid bg-light min-vh-100">

      {/* Navbar */}
      <nav className="navbar bg-white shadow-sm px-3 py-3">
        <Link to={"/dashboard"} style={{textDecoration:"none"}}>
         <span className="navbar-brand fw-bold text-primary">
          <i className="bi bi-people-fill me-2"></i>
          Employee Management
        </span>
        
        </Link>
       

        <div className="d-flex align-items-center gap-3">
          <span className="fw-semibold">Admin</span>

          <Link to={"/"}>
          <button className="btn btn-outline-danger btn-sm">
            <i className="bi bi-box-arrow-right me-1"></i>
            Logout
          </button>
          
          </Link>
          
        </div>
      </nav>

      <div className="row">

        {/* Sidebar
        <div className="col-md-2 bg-white shadow-sm min-vh-100 p-3">
          <h6 className="text-secondary mb-3">MAIN MENU</h6>

          <Link to="/dashboard" className="btn btn-primary w-100 text-start mb-2">
            <i className="bi bi-speedometer2 me-2"></i> Dashboard
          </Link>

          <Link to="/employees" className="btn btn-light w-100 text-start mb-2">
            <i className="bi bi-people me-2"></i> Employees
          </Link>

          <Link to="/departments" className="btn btn-light w-100 text-start mb-2">
            <i className="bi bi-building me-2"></i> Departments
          </Link>

          <Link to="/users" className="btn btn-light w-100 text-start mb-2">
            <i className="bi bi-person-gear me-2"></i> User Management
          </Link>

          <Link to="/profile" className="btn btn-light w-100 text-start mb-2">
            <i className="bi bi-person-circle me-2"></i> My Profile
          </Link>
        </div> */}

        {/* Main Content */}
        <div className="col-md-10 p-4">

          <div className="mb-4">
            <h3 className="fw-bold">Dashboard</h3>
            <p className="text-secondary">Welcome back, Admin!</p>
          </div>

          {/* Statistics */}
          <div className="row g-3 mb-4">
            {stats.map((item, index) => (
              <div className="col-md-3" key={index}>
                <div className="card border-0 shadow-sm p-3">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <p className="text-secondary mb-2">{item.title}</p>
                      <h3 className="fw-bold mb-0">{item.count}</h3>
                    </div>

                    <div className={`bg-${item.color}-subtle text-${item.color} rounded-3 p-3`}>
                      <i className={`bi ${item.icon} fs-4`}></i>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Employee Table */}
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white p-3 d-flex justify-content-between">
              <h5 className="fw-bold mb-0">Recent Employees</h5>

              <Link to="/employees" className="btn btn-primary btn-sm">
                View All
              </Link>
            </div>

            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Department</th>
                    <th>Role</th>
                  </tr>
                </thead>

                <tbody>
                  {employees.map((emp, index) => (
                    <tr key={index}>
                      <td className="fw-semibold">{emp.name}</td>
                      <td>{emp.email}</td>
                      <td>{emp.department}</td>
                      <td>
                        <span className="badge bg-primary-subtle text-primary">
                          {emp.role}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>


<div className="card border-0 shadow-sm mt-4">
  <div className="card-header bg-white py-3">
    <h5 className="mb-0 fw-bold">Recent Activities</h5>
  </div>

  <div className="card-body">

    <div className="d-flex align-items-center mb-3">
      <i className="bi bi-person-plus-fill text-success fs-4 me-3"></i>
      <div>
        <h6 className="mb-0">New Employee Added</h6>
        <small className="text-muted">Arun Kumar joined the IT department</small>
      </div>
      <small className="text-muted ms-auto">Today</small>
    </div>

    <hr />

    <div className="d-flex align-items-center mb-3">
      <i className="bi bi-pencil-square text-primary fs-4 me-3"></i>
      <div>
        <h6 className="mb-0">Employee Details Updated</h6>
        <small className="text-muted">Priya Sharma's details were updated</small>
      </div>
      <small className="text-muted ms-auto">Yesterday</small>
    </div>

    <hr />

    <div className="d-flex align-items-center">
      <i className="bi bi-building text-warning fs-4 me-3"></i>
      <div>
        <h6 className="mb-0">New Department Created</h6>
        <small className="text-muted">Finance department was created</small>
      </div>
      <small className="text-muted ms-auto">2 days ago</small>
    </div>

  </div>
</div>



    </div>
  );
}

export default Dashboard;
