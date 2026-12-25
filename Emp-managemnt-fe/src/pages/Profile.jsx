
import { useState } from "react";
import { Link } from "react-router-dom";

function Profile() {
  const [profile, setProfile] = useState({
    name: "Gokul Balaji",
    email: "gokul@gmail.com",
    phone: "9876543210",
    department: "Information Technology",
    designation: "Software Developer",
    role: "Admin",
    joiningDate: "2026-06-15",
    address: "Chennai, Tamil Nadu",
  });

  const [editMode, setEditMode] = useState(false);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    setEditMode(false);
    alert("Profile updated successfully!");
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

      <div className="container py-4">

        <div className="mb-4">
          <h3 className="fw-bold">My Profile</h3>
          <p className="text-secondary">View and manage your personal information</p>
        </div>

        <div className="row g-4">

          <div className="col-lg-4">
            <div className="card border-0 shadow-sm text-center p-4">

              <div
                className="rounded-circle bg-primary text-white d-flex justify-content-center align-items-center mx-auto mb-3"
                style={{ width: "100px", height: "100px", fontSize: "35px" }}
              >
                GB
              </div>

              <h5 className="fw-bold">{profile.name}</h5>
              <p className="text-secondary mb-2">{profile.designation}</p>

              <span className="badge bg-primary align-self-center px-3 py-2">
                {profile.role}
              </span>

              <hr />

              <div className="text-start">
                <p><i className="bi bi-envelope me-2 text-primary"></i>{profile.email}</p>
                <p><i className="bi bi-building me-2 text-primary"></i>{profile.department}</p>
                <p className="mb-0"><i className="bi bi-calendar me-2 text-primary"></i>Joined: {profile.joiningDate}</p>
              </div>

            </div>
          </div>

          <div className="col-lg-8">
            <div className="card border-0 shadow-sm p-4">

              <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="fw-bold mb-0">Personal Information</h5>

                <button
                  className="btn btn-outline-primary btn-sm"
                  onClick={() => setEditMode(!editMode)}
                >
                  <i className="bi bi-pencil me-1"></i>
                  {editMode ? "Cancel" : "Edit Profile"}
                </button>
              </div>

              <form onSubmit={handleSave}>
                <div className="row g-3">

                  {[
                    { label: "Full Name", name: "name" },
                    { label: "Email Address", name: "email" },
                    { label: "Phone Number", name: "phone" },
                    { label: "Department", name: "department" },
                    { label: "Designation", name: "designation" },
                    { label: "Address", name: "address" },
                  ].map((field) => (
                    <div className="col-md-6" key={field.name}>
                      <label className="form-label fw-semibold">{field.label}</label>
                      <input
                        type="text"
                        name={field.name}
                        className="form-control"
                        value={profile[field.name]}
                        onChange={handleChange}
                        readOnly={!editMode}
                      />
                    </div>
                  ))}

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Role</label>
                    <input
                      type="text"
                      className="form-control"
                      value={profile.role}
                      readOnly
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Joining Date</label>
                    <input
                      type="date"
                      className="form-control"
                      value={profile.joiningDate}
                      readOnly
                    />
                  </div>

                </div>

                {editMode && (
                  <div className="text-end mt-4">
                    <button type="submit" className="btn btn-primary">
                      <i className="bi bi-check-circle me-2"></i>
                      Save Changes
                    </button>
                  </div>
                )}

              </form>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Profile;
