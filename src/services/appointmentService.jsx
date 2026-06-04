import api from "./api";

export const getAppointments = () => {
  return api.get("/appointment/all");
};

export const bookAppointment = (appointment) => {
  return api.post("/appointment/book", appointment);
};

export const completeAppointment = (id) => {
  return api.put(`/appointment/complete/${id}`);
};

export const cancelAppointment = (id) => {
  return api.put(`/appointment/cancel/${id}`);
};