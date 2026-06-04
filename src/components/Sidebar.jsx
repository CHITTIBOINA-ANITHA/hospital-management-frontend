import { Link } from "react-router-dom";

function Sidebar() {

  return (

    <div
      className="bg-dark text-white vh-100 p-3"
      style={{width:"250px"}}
    >

      <h3 className="mb-4">
        MedSync
      </h3>

      <ul className="nav flex-column">

        <li className="nav-item">
          <Link
            className="nav-link text-white"
            to="/dashboard"
          >
            Dashboard
          </Link>
        </li>

        <li className="nav-item">
          <Link
            className="nav-link text-white"
            to="/doctors"
          >
            Doctors
          </Link>
        </li>

        <li className="nav-item">
          <Link
            className="nav-link text-white"
            to="/patients"
          >
            Patients
          </Link>
        </li>

        <li className="nav-item">
          <Link
            className="nav-link text-white"
            to="/appointments"
          >
            Appointments
          </Link>
        </li>

        <li className="nav-item">
          <Link
            className="nav-link text-white"
            to="/diagnosis"
          >
            Diagnosis
          </Link>
        </li>

        <li className="nav-item">
          <Link
            className="nav-link text-white"
            to="/discharge"
          >
            Discharge
          </Link>
        </li>

      </ul>

    </div>
  );
}

export default Sidebar;