
import { useState } from "react";
import { Link } from "react-router-dom";

function UserManagement() {
  const [users, setUsers] = useState([
    { id: 1, name: "Gokul Balaji", email: "gokul@gmail.com", role: "Admin", status: "Active" },
    { id: 2, name: "Priya Sharma", email: "priya@gmail.com", role: "HR", status: "Active" },
    { id: 3, name: "Arun Kumar", email: "arun@gmail.com", role: "Employee", status: "Active" },
    { id: 4, name: "Rahul Raj", email: "rahul@gmail.com", role: "Employee", status: "Inactive" },
  ]);

  const changeRole = (id, newRole) => {
    setUsers(users.map((user) =>
      user.id === id ? { ...user, role: newRole } : user
    ));
  };

  const changeStatus = (id) => {
    setUsers(users.map((user) =>
      user.id === id
        ? { ...user, status: user.status === "Active" ? "Inactive" : "Active" }
        : user
    ));
  };

  const deleteUser = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((user) => user.id !== id));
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

      <div className="container-fluid p-4">

        <div className="mb-4">
          <h3 className="fw-bold">User Management</h3>
          <p className="text-secondary">
            Manage users and their access permissions
          </p>
        </div>

        <div className="row g-3 mb-4">
          {[
            { title: "Total Users", count: users.length, icon: "bi-people", color: "primary" },
            { title: "Admins", count: users.filter(u => u.role === "Admin").length, icon: "bi-shield-check", color: "danger" },
            { title: "HR Members", count: users.filter(u => u.role === "HR").length, icon: "bi-person-badge", color: "warning" },
            { title: "Employees", count: users.filter(u => u.role === "Employee").length, icon: "bi-person", color: "success" },
          ].map((item, index) => (
            <div className="col-md-3" key={index}>
              <div className="card border-0 shadow-sm p-3">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <p className="text-secondary mb-1">{item.title}</p>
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

        <div className="card border-0 shadow-sm">
          <div className="card-header bg-white p-3">
            <h5 className="fw-bold mb-0">All Users</h5>
          </div>

          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td className="fw-semibold">{user.name}</td>
                    <td>{user.email}</td>

                    <td>
                      <select
                        className="form-select form-select-sm"
                        style={{ width: "130px" }}
                        value={user.role}
                        onChange={(e) => changeRole(user.id, e.target.value)}
                      >
                        <option value="Admin">Admin</option>
                        <option value="HR">HR</option>
                        <option value="Employee">Employee</option>
                      </select>
                    </td>

                    <td>
                      <span className={`badge ${user.status === "Active" ? "bg-success" : "bg-secondary"}`}>
                        {user.status}
                      </span>
                    </td>

                    <td>
                      <button
                        className="btn btn-sm btn-outline-primary me-2"
                        onClick={() => changeStatus(user.id)}
                      >
                        {user.status === "Active" ? "Deactivate" : "Activate"}
                      </button>

                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => deleteUser(user.id)}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}

                {users.length === 0 && (
                  <tr>
                    <td colSpan="6" className="text-center py-4 text-secondary">
                      No users found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}

export default UserManagement;
