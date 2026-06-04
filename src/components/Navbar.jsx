import { useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const email =
    localStorage.getItem("email");

  const role =
    localStorage.getItem("role");

  const logout = () => {

    localStorage.clear();

    navigate("/login");
  };

  return (

    <nav className="navbar navbar-light bg-white shadow-sm px-4">

      <h4>
        Hospital Management System
      </h4>

      <div className="d-flex align-items-center">

        <div className="me-4 text-end">

          <div className="fw-bold">
            {email}
          </div>

          <small className="text-muted">
            {role}
          </small>

        </div>

        <button
          className="btn btn-danger"
          onClick={logout}
        >
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;