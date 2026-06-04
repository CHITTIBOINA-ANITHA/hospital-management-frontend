import api from "./api";

export const getDoctors = () =>
    api.get("/doctor/all");

export const addDoctor = (doctor) =>
    api.post("/doctor/add", doctor);

export const updateDoctor = (id, doctor) =>
    api.put(`/doctor/update/${id}`, doctor);

export const deleteDoctor = (id) =>
    api.delete(`/doctor/delete/${id}`);