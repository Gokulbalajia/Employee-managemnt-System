
import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: "bi-speedometer2" },
    { name: "Employees", path: "/employees", icon: "bi-people" },
    { name: "Departments", path: "/departments", icon: "bi-building" },
    { name: "User Management", path: "/users", icon: "bi-person-gear" },
    { name: "My Profile", path: "/profile", icon: "bi-person-circle" },
  ];

  return (
    <div className="bg-white shadow-sm min-vh-100 p-3">

      <h5 className="fw-bold text-primary mb-4">
        <i className="bi bi-people-fill me-2"></i>
        EMS
      </h5>

      <p className="text-secondary small fw-bold">MAIN MENU</p>

      {menuItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `d-flex align-items-center text-decoration-none rounded p-3 mb-2 ${
              isActive
                ? "bg-primary text-white"
                : "text-dark bg-light"
            }`
          }
        >
          <i className={`bi ${item.icon} me-3`}></i>
          {item.name}
        </NavLink>
      ))}

      <hr />

      
<NavLink
  to="/"
  onClick={() => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (!confirmLogout) {
      window.history.back();
    }
  }}
  className="d-flex align-items-center text-decoration-none text-danger p-3"
>
  <i className="bi bi-box-arrow-right me-3"></i>
  Logout
</NavLink>


    </div>
  );
}

export default Sidebar;
