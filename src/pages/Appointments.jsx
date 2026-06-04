import { useEffect, useState } from "react";
import Layout from "../components/Layout";

import {
  getAppointments,
  bookAppointment,
  completeAppointment,
  cancelAppointment
} from "../services/appointmentService";

function Appointments() {

  const [appointments, setAppointments] = useState([]);

  const [appointment, setAppointment] = useState({
    doctorId: "",
    patientId: "",
    appointmentDate: "",
    appointmentTime: ""
  });

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {

    const response = await getAppointments();

    setAppointments(response.data);
  };

  const handleChange = (e) => {

    setAppointment({
      ...appointment,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    await bookAppointment(appointment);

    setAppointment({
      doctorId: "",
      patientId: "",
      appointmentDate: "",
      appointmentTime: ""
    });

    loadAppointments();
  };

  const handleComplete = async (id) => {

    await completeAppointment(id);

    loadAppointments();
  };

  const handleCancel = async (id) => {

    await cancelAppointment(id);

    loadAppointments();
  };

  return (

    <Layout>

      <h2 className="mb-4">
        Appointment Management
      </h2>

      <div className="card shadow p-3 mb-4">

        <form onSubmit={handleSubmit}>

          <div className="row">

            <div className="col-md-3">

              <input
                type="number"
                name="doctorId"
                value={appointment.doctorId}
                onChange={handleChange}
                className="form-control"
                placeholder="Doctor ID"
              />

            </div>

            <div className="col-md-3">

              <input
                type="number"
                name="patientId"
                value={appointment.patientId}
                onChange={handleChange}
                className="form-control"
                placeholder="Patient ID"
              />

            </div>

            <div className="col-md-3">

              <input
                type="date"
                name="appointmentDate"
                value={appointment.appointmentDate}
                onChange={handleChange}
                className="form-control"
              />

            </div>

            <div className="col-md-3">

              <input
                type="time"
                name="appointmentTime"
                value={appointment.appointmentTime}
                onChange={handleChange}
                className="form-control"
              />

            </div>

          </div>

          <button
            className="btn btn-primary mt-3"
          >
            Book Appointment
          </button>

        </form>

      </div>

      <table className="table table-bordered">

        <thead className="table-dark">

          <tr>

            <th>ID</th>
            <th>Doctor ID</th>
            <th>Patient ID</th>
            <th>Date</th>
            <th>Time</th>
            <th>Status</th>
            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          {appointments.map((a) => (

            <tr key={a.id}>

              <td>{a.id}</td>
              <td>{a.doctorId}</td>
              <td>{a.patientId}</td>
              <td>{a.appointmentDate}</td>
              <td>{a.appointmentTime}</td>
              <td>{a.status}</td>

              <td>

                <button
                  className="btn btn-success btn-sm me-2"
                  onClick={() =>
                    handleComplete(a.id)}
                >
                  Complete
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() =>
                    handleCancel(a.id)}
                >
                  Cancel
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </Layout>
  );
}

export default Appointments;