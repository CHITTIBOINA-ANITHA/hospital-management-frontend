import { useEffect, useState } from "react";
import Layout from "../components/Layout";

import {
  getDischarges,
  createDischarge,
  updateDischarge,
  deleteDischarge
} from "../services/dischargeService";

function Discharge() {

  const [discharges, setDischarges] = useState([]);

  const [editId, setEditId] = useState(null);

  const [discharge, setDischarge] = useState({
    patientId: "",
    doctorId: "",
    diagnosisId: "",
    admissionDate: "",
    dischargeDate: "",
    treatmentSummary: "",
    prescription: "",
    followUpInstructions: ""
  });

  useEffect(() => {
    loadDischarges();
  }, []);

  const loadDischarges = async () => {

    const response = await getDischarges();

    setDischarges(response.data);
  };

  const handleChange = (e) => {

    setDischarge({
      ...discharge,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if(editId){

      await updateDischarge(
        editId,
        discharge
      );

    } else {

      await createDischarge(discharge);
    }

    setDischarge({
      patientId:"",
      doctorId:"",
      diagnosisId:"",
      admissionDate:"",
      dischargeDate:"",
      treatmentSummary:"",
      prescription:"",
      followUpInstructions:""
    });

    setEditId(null);

    loadDischarges();
  };

  const handleEdit = (d) => {

    setDischarge(d);

    setEditId(d.id);
  };

  const handleDelete = async (id) => {

    if(window.confirm(
      "Delete Discharge Record?"
    )) {

      await deleteDischarge(id);

      loadDischarges();
    }
  };

  return (

    <Layout>

      <h2 className="mb-4">
        Discharge Management
      </h2>

      <div className="card shadow p-3 mb-4">

        <form onSubmit={handleSubmit}>

          <div className="row">

            <div className="col-md-4 mb-2">

              <input
                type="number"
                name="patientId"
                value={discharge.patientId}
                onChange={handleChange}
                className="form-control"
                placeholder="Patient ID"
              />

            </div>

            <div className="col-md-4 mb-2">

              <input
                type="number"
                name="doctorId"
                value={discharge.doctorId}
                onChange={handleChange}
                className="form-control"
                placeholder="Doctor ID"
              />

            </div>

            <div className="col-md-4 mb-2">

              <input
                type="number"
                name="diagnosisId"
                value={discharge.diagnosisId}
                onChange={handleChange}
                className="form-control"
                placeholder="Diagnosis ID"
              />

            </div>

            <div className="col-md-6 mb-2">

              <input
                type="date"
                name="admissionDate"
                value={discharge.admissionDate}
                onChange={handleChange}
                className="form-control"
              />

            </div>

            <div className="col-md-6 mb-2">

              <input
                type="date"
                name="dischargeDate"
                value={discharge.dischargeDate}
                onChange={handleChange}
                className="form-control"
              />

            </div>

            <div className="col-md-12 mb-2">

              <textarea
                name="treatmentSummary"
                value={discharge.treatmentSummary}
                onChange={handleChange}
                className="form-control"
                placeholder="Treatment Summary"
              />

            </div>

            <div className="col-md-12 mb-2">

              <textarea
                name="prescription"
                value={discharge.prescription}
                onChange={handleChange}
                className="form-control"
                placeholder="Prescription"
              />

            </div>

            <div className="col-md-12 mb-2">

              <textarea
                name="followUpInstructions"
                value={discharge.followUpInstructions}
                onChange={handleChange}
                className="form-control"
                placeholder="Follow Up Instructions"
              />

            </div>

            <div className="col-md-12">

              <button
                className="btn btn-primary w-100"
              >
                {editId
                  ? "Update Discharge"
                  : "Create Discharge"}
              </button>

            </div>

          </div>

        </form>

      </div>

      <table className="table table-bordered table-hover">

        <thead className="table-dark">

          <tr>

            <th>ID</th>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Diagnosis</th>
            <th>Discharge Date</th>
            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          {discharges.map((d) => (

            <tr key={d.id}>

              <td>{d.id}</td>
              <td>{d.patientId}</td>
              <td>{d.doctorId}</td>
              <td>{d.diagnosisId}</td>
              <td>{d.dischargeDate}</td>

              <td>

                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => handleEdit(d)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() =>
                    handleDelete(d.id)}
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

export default Discharge;