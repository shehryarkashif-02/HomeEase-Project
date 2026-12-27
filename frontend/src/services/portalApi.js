// frontend/src/services/portalApi.js
// Live PostgreSQL API client for Employer & Employee Portals
import api from "./api";

const authHeaders = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const req = (method, url, { params, data, headers } = {}) =>
  api({
    method,
    url: `/api/portal${url}`,
    params,
    data,
    headers: { ...authHeaders(), ...headers },
  }).then((r) => r.data);

export const portalApi = {
  // Shared
  getProviders: (params) => req("get", "/providers", { params }),

  // Employer
  getEmployerOverview: () => req("get", "/employer/overview"),
  hireEmployee: (data) => req("post", "/employer/hire", { data }),
  getEmployerBookings: () => req("get", "/employer/bookings"),
  getEmployerAttendance: () => req("get", "/employer/attendance"),
  getEmployerPayments: () => req("get", "/employer/payments"),

  // Employee
  getEmployeeOverview: () => req("get", "/employee/overview"),
  getEmployeeJobs: () => req("get", "/employee/jobs"),
  getEmployeeAttendance: () => req("get", "/employee/attendance"),
  markAttendance: (data) => req("post", "/employee/attendance", { data }),
  getEmployeeLeaves: () => req("get", "/employee/leaves"),
  submitLeave: (data) => req("post", "/employee/leaves", { data }),
  getEmployeeDocuments: () => req("get", "/employee/documents"),
  uploadDocument: (formData) =>
    req("post", "/employee/documents", {
      data: formData,
      headers: { "Content-Type": "multipart/form-data" },
    }),
  getEmployeePayments: () => req("get", "/employee/payments"),
};
