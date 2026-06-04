import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "ADMIN"
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const registerUser = async (e) => {

    e.preventDefault();

    try {

      const response =
      await api.post("/auth/register", formData);

      alert(response.data);

      navigate("/login");

    } catch (error) {

      alert("Registration Failed");
    }
  };

  return (

    <div className="container vh-100 d-flex justify-content-center align-items-center">

      <div className="card p-4 shadow" style={{width:"450px"}}>

        <h2 className="text-center mb-4">
          Register
        </h2>

        <form onSubmit={registerUser}>

          <input
            type="text"
            name="name"
            placeholder="Name"
            className="form-control mb-3"
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="form-control mb-3"
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="form-control mb-3"
            onChange={handleChange}
          />

          <select
            name="role"
            className="form-control mb-3"
            onChange={handleChange}
          >

            <option value="ADMIN">
              ADMIN
            </option>

            <option value="DOCTOR">
              DOCTOR
            </option>

            <option value="RECEPTIONIST">
              RECEPTIONIST
            </option>

          </select>

          <button
            type="submit"
            className="btn btn-primary w-100"
          >
            Register
          </button>

        </form>

      </div>

    </div>
  );
}

export default Register;