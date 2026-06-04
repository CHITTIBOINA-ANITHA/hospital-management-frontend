import api from "./api";

export const getDischarges = () => {
  return api.get("/discharge/all");
};

export const createDischarge = (discharge) => {
  return api.post("/discharge/create", discharge);
};

export const updateDischarge = (id, discharge) => {
  return api.put(`/discharge/update/${id}`, discharge);
};

export const deleteDischarge = (id) => {
  return api.delete(`/discharge/delete/${id}`);
};