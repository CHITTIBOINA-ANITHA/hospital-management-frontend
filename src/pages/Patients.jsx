import { useEffect, useState } from "react";
import Layout from "../components/Layout";

import {
  getPatients,
  addPatient,
  updatePatient,
  deletePatient
} from "../services/patientService";

function Patients() {

  const [patients, setPatients] = useState([]);

  const [patient, setPatient] = useState({
    patientName: "",
    age: "",
    gender: "",
    bloodGroup: "",
    phoneNumber: "",
    address: "",
    medicalHistory: ""
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {

    const response = await getPatients();

    setPatients(response.data);
  };

  const handleChange = (e) => {

    setPatient({
      ...patient,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (editId) {

      await updatePatient(editId, patient);

    } else {

      await addPatient(patient);
    }

    setPatient({
      patientName: "",
      age: "",
      gender: "",
      bloodGroup: "",
      phoneNumber: "",
      address: "",
      medicalHistory: ""
    });

    setEditId(null);

    loadPatients();
  };

  const handleEdit = (patient) => {

    setPatient(patient);

    setEditId(patient.id);
  };

  const handleDelete = async (id) => {

    if (window.confirm("Delete Patient?")) {

      await deletePatient(id);

      loadPatients();
    }
  };

  return (

    <Layout>

      <h2 className="mb-4">
        Patient Management
      </h2>

      <div className="card shadow p-3 mb-4">

        <form onSubmit={handleSubmit}>

          <div className="row">

            <div className="col-md-4 mb-2">

              <input
                type="text"
                name="patientName"
                value={patient.patientName}
                onChange={handleChange}
                placeholder="Patient Name"
                className="form-control"
              />

            </div>

            <div className="col-md-2 mb-2">

              <input
                type="number"
                name="age"
                value={patient.age}
                onChange={handleChange}
                placeholder="Age"
                className="form-control"
              />

            </div>

            <div className="col-md-2 mb-2">

              <select
                name="gender"
                value={patient.gender}
                onChange={handleChange}
                className="form-control"
              >
                <option value="">Gender</option>
                <option>Male</option>
                <option>Female</option>
              </select>

            </div>

            <div className="col-md-2 mb-2">

              <input
                type="text"
                name="bloodGroup"
                value={patient.bloodGroup}
                onChange={handleChange}
                placeholder="Blood Group"
                className="form-control"
              />

            </div>

            <div className="col-md-2 mb-2">

              <input
                type="text"
                name="phoneNumber"
                value={patient.phoneNumber}
                onChange={handleChange}
                placeholder="Phone"
                className="form-control"
              />

            </div>

            <div className="col-md-6 mb-2">

              <input
                type="text"
                name="address"
                value={patient.address}
                onChange={handleChange}
                placeholder="Address"
                className="form-control"
              />

            </div>

            <div className="col-md-6 mb-2">

              <input
                type="text"
                name="medicalHistory"
                value={patient.medicalHistory}
                onChange={handleChange}
                placeholder="Medical History"
                className="form-control"
              />

            </div>

            <div className="col-md-12">

              <button
                className="btn btn-success w-100"
              >
                {editId
                  ? "Update Patient"
                  : "Add Patient"}
              </button>

            </div>

          </div>

        </form>

      </div>

      <table className="table table-bordered table-hover">

        <thead className="table-dark">

          <tr>

            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Blood Group</th>
            <th>Phone</th>
            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          {patients.map((patient) => (

            <tr key={patient.id}>

              <td>{patient.id}</td>
              <td>{patient.patientName}</td>
              <td>{patient.age}</td>
              <td>{patient.gender}</td>
              <td>{patient.bloodGroup}</td>
              <td>{patient.phoneNumber}</td>

              <td>

                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => handleEdit(patient)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(patient.id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </Layout>
  );
}

export default Patients;