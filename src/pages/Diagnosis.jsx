import { useState } from "react";
import Layout from "../components/Layout";

import {
  addDiagnosis,
  getPatientDiagnosis
} from "../services/diagnosisService";

function Diagnosis() {

  const [patientId, setPatientId] = useState("");

  const [diagnoses, setDiagnoses] = useState([]);

  const [diagnosis, setDiagnosis] = useState({
    appointmentId: "",
    doctorId: "",
    patientId: "",
    symptoms: "",
    diagnosis: "",
    prescription: "",
    notes: ""
  });

  const handleChange = (e) => {

    setDiagnosis({
      ...diagnosis,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    await addDiagnosis(diagnosis);

    alert("Diagnosis Added Successfully");

    setDiagnosis({
      appointmentId: "",
      doctorId: "",
      patientId: "",
      symptoms: "",
      diagnosis: "",
      prescription: "",
      notes: ""
    });
  };

  const searchDiagnosis = async () => {

    const response =
      await getPatientDiagnosis(patientId);

    setDiagnoses(response.data);
  };

  return (

    <Layout>

      <h2 className="mb-4">
        Diagnosis Management
      </h2>

      <div className="card shadow p-3 mb-4">

        <form onSubmit={handleSubmit}>

          <div className="row">

            <div className="col-md-4 mb-2">

              <input
                type="number"
                name="appointmentId"
                value={diagnosis.appointmentId}
                onChange={handleChange}
                className="form-control"
                placeholder="Appointment ID"
              />

            </div>

            <div className="col-md-4 mb-2">

              <input
                type="number"
                name="doctorId"
                value={diagnosis.doctorId}
                onChange={handleChange}
                className="form-control"
                placeholder="Doctor ID"
              />

            </div>

            <div className="col-md-4 mb-2">

              <input
                type="number"
                name="patientId"
                value={diagnosis.patientId}
                onChange={handleChange}
                className="form-control"
                placeholder="Patient ID"
              />

            </div>

            <div className="col-md-6 mb-2">

              <textarea
                name="symptoms"
                value={diagnosis.symptoms}
                onChange={handleChange}
                className="form-control"
                placeholder="Symptoms"
              />

            </div>

            <div className="col-md-6 mb-2">

              <textarea
                name="diagnosis"
                value={diagnosis.diagnosis}
                onChange={handleChange}
                className="form-control"
                placeholder="Diagnosis"
              />

            </div>

            <div className="col-md-6 mb-2">

              <textarea
                name="prescription"
                value={diagnosis.prescription}
                onChange={handleChange}
                className="form-control"
                placeholder="Prescription"
              />

            </div>

            <div className="col-md-6 mb-2">

              <textarea
                name="notes"
                value={diagnosis.notes}
                onChange={handleChange}
                className="form-control"
                placeholder="Notes"
              />

            </div>

            <div className="col-md-12">

              <button
                className="btn btn-primary w-100"
              >
                Save Diagnosis
              </button>

            </div>

          </div>

        </form>

      </div>

      <div className="card shadow p-3 mb-4">

        <h5>Search Patient Diagnosis</h5>

        <div className="row">

          <div className="col-md-4">

            <input
              type="number"
              value={patientId}
              onChange={(e) =>
                setPatientId(e.target.value)}
              placeholder="Patient ID"
              className="form-control"
            />

          </div>

          <div className="col-md-2">

            <button
              onClick={searchDiagnosis}
              className="btn btn-success"
            >
              Search
            </button>

          </div>

        </div>

      </div>

      <table className="table table-bordered">

        <thead className="table-dark">

          <tr>

            <th>ID</th>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Diagnosis</th>
            <th>Prescription</th>

          </tr>

        </thead>

        <tbody>

          {diagnoses.map((d) => (

            <tr key={d.id}>

              <td>{d.id}</td>
              <td>{d.patientId}</td>
              <td>{d.doctorId}</td>
              <td>{d.diagnosis}</td>
              <td>{d.prescription}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </Layout>
  );
}

export default Diagnosis;