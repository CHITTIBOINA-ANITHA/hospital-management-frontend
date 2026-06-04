import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import api from "../services/api";

import {
  FaUserMd,
  FaUsers,
  FaCalendarCheck,
  FaFileMedical
} from "react-icons/fa";

function Dashboard() {

  const [doctorCount, setDoctorCount] = useState(0);
  const [patientCount, setPatientCount] = useState(0);
  const [appointmentCount, setAppointmentCount] = useState(0);
  const [dischargeCount, setDischargeCount] = useState(0);

  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {

    try {

      const doctors =
        await api.get("/doctor/all");

      const patients =
        await api.get("/patient/all");

      const appointmentsResponse =
        await api.get("/appointment/all");

      const discharges =
        await api.get("/discharge/all");

      setDoctorCount(doctors.data.length);

      setPatientCount(patients.data.length);

      setAppointmentCount(
        appointmentsResponse.data.length
      );

      setDischargeCount(
        discharges.data.length
      );

      setAppointments(
        appointmentsResponse.data
      );

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <div className="d-flex">

      <Sidebar />

      <div className="flex-grow-1">

        <Navbar />

        <div className="container-fluid mt-4">

          <div className="row g-4">

            {/* Doctors */}

            <div className="col-md-3">

              <div className="card bg-primary text-white shadow border-0">

                <div className="card-body text-center">

                  <FaUserMd size={35} />

                  <h5 className="mt-2">
                    Doctors
                  </h5>

                  <h2>
                    {doctorCount}
                  </h2>

                </div>

              </div>

            </div>

            {/* Patients */}

            <div className="col-md-3">

              <div className="card bg-success text-white shadow border-0">

                <div className="card-body text-center">

                  <FaUsers size={35} />

                  <h5 className="mt-2">
                    Patients
                  </h5>

                  <h2>
                    {patientCount}
                  </h2>

                </div>

              </div>

            </div>

            {/* Appointments */}

            <div className="col-md-3">

              <div className="card bg-warning text-white shadow border-0">

                <div className="card-body text-center">

                  <FaCalendarCheck size={35} />

                  <h5 className="mt-2">
                    Appointments
                  </h5>

                  <h2>
                    {appointmentCount}
                  </h2>

                </div>

              </div>

            </div>

            {/* Discharges */}

            <div className="col-md-3">

              <div className="card bg-danger text-white shadow border-0">

                <div className="card-body text-center">

                  <FaFileMedical size={35} />

                  <h5 className="mt-2">
                    Discharges
                  </h5>

                  <h2>
                    {dischargeCount}
                  </h2>

                </div>

              </div>

            </div>

          </div>

          {/* Recent Appointments */}

          <div className="card shadow border-0 mt-5">

            <div className="card-body">

              <h4 className="mb-4">
                Recent Appointments
              </h4>

              <table className="table table-hover">

                <thead className="table-dark">

                  <tr>

                    <th>ID</th>
                    <th>Doctor ID</th>
                    <th>Patient ID</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Status</th>

                  </tr>

                </thead>

                <tbody>

                  {appointments
                    .slice(0, 5)
                    .map((appointment) => (

                      <tr key={appointment.id}>

                        <td>
                          {appointment.id}
                        </td>

                        <td>
                          {appointment.doctorId}
                        </td>

                        <td>
                          {appointment.patientId}
                        </td>

                        <td>
                          {appointment.appointmentDate}
                        </td>

                        <td>
                          {appointment.appointmentTime}
                        </td>

                        <td>

                          <span
                            className={
                              appointment.status === "COMPLETED"
                                ? "badge bg-success"
                                : appointment.status === "CANCELLED"
                                ? "badge bg-danger"
                                : "badge bg-warning"
                            }
                          >
                            {appointment.status}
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

    </div>
  );
}

export default Dashboard;