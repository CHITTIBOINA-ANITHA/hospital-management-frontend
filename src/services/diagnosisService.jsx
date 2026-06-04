import api from "./api";

export const addDiagnosis = (diagnosis) => {
  return api.post("/diagnosis/add", diagnosis);
};

export const getPatientDiagnosis = (patientId) => {
  return api.get(`/diagnosis/patient/${patientId}`);
};

export const getDoctorDiagnosis = (doctorId) => {
  return api.get(`/diagnosis/doctor/${doctorId}`);
};