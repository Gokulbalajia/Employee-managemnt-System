
// import { Outlet } from "react-router-dom";
// import Sidebar from "../components/Sidebar";

// function MainLayout() {
//   return (
//     <div className="container-fluid">
//       <div className="row">
//         <div className="col-md-2 p-0">
//           <Sidebar />
//         </div>

//         <div className="col-md-10 p-4">
//           <Outlet />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default MainLayout;






import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function MainLayout() {
  return (
    <div className="d-flex min-vh-100 bg-light">

      <div style={{ width: "240px", flexShrink: 0 }}>
        <Sidebar />
      </div>

      <div className="flex-grow-1">

        <nav className="navbar bg-white shadow-sm px-4">
          <span className="navbar-brand fw-bold">
            Employee Management System
          </span>

          
<div className="ms-auto d-flex align-items-center gap-3">

  <button className="btn btn-light position-relative">
    <i className="bi bi-bell fs-5"></i>
    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
      3
    </span>
  </button>

  <div className="dropdown">
    <button
      className="btn btn-light dropdown-toggle"
      data-bs-toggle="dropdown"
    >
      <i className="bi bi-person-circle fs-5 me-2"></i>
      Admin
    </button>

    <ul className="dropdown-menu dropdown-menu-end">
      <li>
        <a className="dropdown-item" href="/profile">
          <i className="bi bi-person me-2"></i>My Profile
        </a>
      </li>
      <li><hr className="dropdown-divider" /></li>
      <li>
        <a className="dropdown-item text-danger" href="/">
          <i className="bi bi-box-arrow-right me-2"></i>Logout
        </a>
      </li>
    </ul>
  </div>

</div>

        </nav>

        <main className="p-4">
          <Outlet />
        </main>

      </div>
    </div>
  );
}

export default MainLayout;
