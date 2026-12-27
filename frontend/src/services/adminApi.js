// frontend/src/services/adminApi.js
// Real Backend API Client for HomeEase Admin Control System (Zero silent mock fallback)
import api from "./api";

const authHeaders = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const req = (method, url, { params, data, responseType } = {}) =>
  api({
    method,
    url: `/api/admin${url}`,
    params,
    data,
    responseType,
    headers: authHeaders(),
  }).then((r) => r.data);

export const adminApi = {
  // Phase 3: Analytics
  getAnalytics: (params) => req("get", "/analytics/overview", { params }),

  // Phase 4: Users, Employees, Employers
  getUsers: (params) => req("get", "/users", { params }),
  getUserProfile: (id) => req("get", `/users/${id}/profile`),
  createUser: (data) => req("post", "/users", { data }),
  updateUser: (id, data) => req("put", `/users/${id}`, { data }),
  updateUserStatus: (id, data) => req("patch", `/users/${id}/status`, { data }),
  deleteUser: (id) => req("delete", `/users/${id}`),
  getEmployees: (params) => req("get", "/employees", { params }),
  getEmployers: (params) => req("get", "/employers", { params }),

  // Phase 5: Services, Bookings, Contracts
  getServices: () => req("get", "/services"),
  createService: (data) => req("post", "/services", { data }),
  updateService: (id, data) => req("put", `/services/${id}`, { data }),
  getBookings: (params) => req("get", "/bookings", { params }),
  updateBookingStatus: (id, status) => req("patch", `/bookings/${id}/status`, { data: { status } }),
  getContracts: (params) => req("get", "/contracts", { params }),
  updateContract: (id, data) => req("patch", `/contracts/${id}`, { data }),
  downloadContract: (id) => req("get", `/contracts/${id}/download`, { responseType: "blob" }),

  // Phase 6: Attendance & Leaves
  getAttendance: (params) => req("get", "/attendance", { params }),
  correctAttendance: (id, data) => req("put", `/attendance/${id}`, { data }),
  getLeaves: (params) => req("get", "/leaves", { params }),
  decideLeave: (id, data) => req("patch", `/leaves/${id}/decision`, { data }),

  // Phase 7: Finance & Payments
  getPayments: (params) => req("get", "/payments", { params }),
  settlePayment: (id, data) => req("post", `/payments/${id}/settle`, { data }),

  // Phase 8: Verification Center
  getVerifications: (params) => req("get", "/verifications", { params }),
  getDocumentBlob: (id) => req("get", `/documents/${id}/file`, { responseType: "blob" }),
  decideVerification: (id, data) => req("post", `/verifications/${id}/decision`, { data }),

  // Phase 9: Reviews, Complaints, Notifications
  getReviews: (params) => req("get", "/reviews", { params }),
  deleteReview: (id) => req("delete", `/reviews/${id}`),
  getComplaints: (params) => req("get", "/complaints", { params }),
  updateComplaint: (id, data) => req("patch", `/complaints/${id}`, { data }),
  getNotifications: () => req("get", "/notifications"),
  sendNotification: (data) => req("post", "/notifications/send", { data }),

  // Phase 10: Reports, Admins RBAC, Audit Logs
  getReport: (type, params) => req("get", `/reports/${type}`, { params }),
  getAdmins: () => req("get", "/admins"),
  updateAdminRole: (id, admin_role) => req("patch", `/admins/${id}/role`, { data: { admin_role } }),
  getAuditLogs: (params) => req("get", "/audit-logs", { params }),

  // Phase 11: Platform Settings
  getSettings: () => req("get", "/settings"),
  updateSettings: (settings) => req("put", "/settings", { data: { settings } }),
};

export function extractApiError(err, fallback = "Request failed. Please check server connectivity.") {
  return err?.response?.data?.message || err?.message || fallback;
}

export function downloadCSV(rows, filename = "homeease-export.csv") {
  if (!rows || !rows.length) return;
  const keys = Object.keys(rows[0]);
  const escape = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const csv = [keys.join(","), ...rows.map((r) => keys.map((k) => escape(r[k])).join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
