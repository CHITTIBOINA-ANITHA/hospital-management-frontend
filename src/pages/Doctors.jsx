import { useEffect, useState } from "react";
import Layout from "../components/Layout";

import {
  getDoctors,
  addDoctor,
  updateDoctor,
  deleteDoctor
} from "../services/doctorService";

function Doctors() {
    
  const [doctors, setDoctors] = useState([]);

  const [doctor, setDoctor] = useState({
    name: "",
    specialization: "",
    email: "",
    phone: "",
    availability: ""
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    loadDoctors();
  }, []);

  const loadDoctors = async () => {

    try {

      const response =
      await getDoctors();

      setDoctors(response.data);

    } catch(error) {

      console.log(error);
    }
  };

  const handleChange = (e) => {

    setDoctor({
      ...doctor,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      if(editId){

        await updateDoctor(
          editId,
          doctor
        );

      } else {

        await addDoctor(doctor);
      }

      setDoctor({
        name:"",
        specialization:"",
        email:"",
        phone:"",
        availability:""
      });

      setEditId(null);

      loadDoctors();

    } catch(error){

      console.log(error);
    }
  };

  const handleEdit = (doctor) => {

    setDoctor(doctor);
    setEditId(doctor.id);
  };

  const handleDelete = async (id) => {

    if(window.confirm(
      "Delete Doctor?"
    )) {

      await deleteDoctor(id);

      loadDoctors();
    }
  };

  return (

    <Layout>

      <h2 className="mb-4">
        Doctor Management
      </h2>

      <div className="card p-3 shadow mb-4">

        <form onSubmit={handleSubmit}>

          <div className="row">

            <div className="col-md-4 mb-2">

              <input
                type="text"
                name="name"
                value={doctor.name}
                onChange={handleChange}
                className="form-control"
                placeholder="Doctor Name"
              />

            </div>

            <div className="col-md-4 mb-2">

              <input
                type="text"
                name="specialization"
                value={doctor.specialization}
                onChange={handleChange}
                className="form-control"
                placeholder="Specialization"
              />

            </div>

            <div className="col-md-4 mb-2">

              <input
                type="email"
                name="email"
                value={doctor.email}
                onChange={handleChange}
                className="form-control"
                placeholder="Email"
              />

            </div>

            <div className="col-md-4 mb-2">

              <input
                type="text"
                name="phone"
                value={doctor.phone}
                onChange={handleChange}
                className="form-control"
                placeholder="Phone"
              />

            </div>

            <div className="col-md-4 mb-2">

              <input
                type="text"
                name="availability"
                value={doctor.availability}
                onChange={handleChange}
                className="form-control"
                placeholder="Availability"
              />

            </div>

            <div className="col-md-4 mb-2">

              <button
                className="btn btn-primary w-100"
              >
                {editId
                  ? "Update Doctor"
                  : "Add Doctor"}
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
            <th>Specialization</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Availability</th>
            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          {doctors.map((doctor) => (

            <tr key={doctor.id}>

              <td>{doctor.id}</td>
              <td>{doctor.name}</td>
              <td>{doctor.specialization}</td>
              <td>{doctor.email}</td>
              <td>{doctor.phone}</td>
              <td>{doctor.availability}</td>

              <td>

                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() =>
                  handleEdit(doctor)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() =>
                  handleDelete(doctor.id)}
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

export default Doctors;