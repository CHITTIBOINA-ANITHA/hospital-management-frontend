import api from "./api";

export const getPatients = () => {
  return api.get("/patient/all");
};

export const addPatient = (patient) => {
  return api.post("/patient/add", patient);
};

export const updatePatient = (id, patient) => {
  return api.put(`/patient/update/${id}`, patient);
};

export const deletePatient = (id) => {
  return api.delete(`/patient/delete/${id}`);
};