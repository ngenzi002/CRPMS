import axios from "axios";

const API_URL = "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

// Auth API
export const authAPI = {
  register: (username, password) =>
    api.post("/auth/register", { username, password, fullName: username }),
  login: (username, password) =>
    api.post("/auth/login", { username, password }),
  logout: () => api.post("/auth/logout"),
  getCurrentUser: () => api.get("/auth/me"),
};

// Services API
export const servicesAPI = {
  getAll: () => api.get("/services"),
  getById: (serviceCode) => api.get(`/services/${serviceCode}`),
  create: (data) => api.post("/services", data),
  update: (serviceCode, data) => api.put(`/services/${serviceCode}`, data),
  delete: (serviceCode) => api.delete(`/services/${serviceCode}`),
};

// Cars API
export const carsAPI = {
  getAll: () => api.get("/cars"),
  getById: (plateNumber) => api.get(`/cars/${plateNumber}`),
  create: (data) => api.post("/cars", data),
  update: (plateNumber, data) => api.put(`/cars/${plateNumber}`, data),
  delete: (plateNumber) => api.delete(`/cars/${plateNumber}`),
};

// Service Records API
export const serviceRecordsAPI = {
  getAll: () => api.get("/service-records"),
  getById: (recordNumber) => api.get(`/service-records/${recordNumber}`),
  create: (data) => api.post("/service-records", data),
  update: (recordNumber, data) => api.put(`/service-records/${recordNumber}`, data),
  delete: (recordNumber) => api.delete(`/service-records/${recordNumber}`),
  getByPlateNumber: (plateNumber) => api.get(`/service-records/car/${plateNumber}`),
};

// Payments API
export const paymentsAPI = {
  getAll: () => api.get("/payments"),
  getById: (paymentNumber) => api.get(`/payments/${paymentNumber}`),
  create: (data) => api.post("/payments", data),
  update: (paymentNumber, data) => api.put(`/payments/${paymentNumber}`, data),
  delete: (paymentNumber) => api.delete(`/payments/${paymentNumber}`),
  getDailyReport: (date) => api.get("/payments/report/daily", { params: { date } }),
  generateBill: (paymentNumber) => api.get(`/payments/bill/${paymentNumber}`),
};

export default api;
