import axios from "axios";

const BASE = "http://localhost:5001/api/auth";

// Automatically attach JWT token to all requests if present
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ---- Authentication & Authorization API ----
export const loginUser = (credentials) => axios.post(`${BASE}/login`, credentials);
export const signupUser = (userData) => axios.post(`${BASE}/signup`, userData);
export const getMe = () => axios.get(`${BASE}/me`);

// ---- Request API calls ----
export const getAllRequests = () =>
  axios.get(`${BASE}/fetchData`).then((r) => r.data?.getter || []);

// manager approves / rejects
export const managerDecision = (id, managerStatus, notes = "") =>
  axios.put(`${BASE}/manager/${id}`, { managerStatus, notes });

// HR / Admin finalizes (server sets the final status from the manager's decision)
export const hrFinalize = (id) => axios.put(`${BASE}/hr/${id}`);

// ---- helpers ----
export const norm = (s) => (s || "pending").toLowerCase();

/**
 * Status shown to the USER:
 *  - pending      -> manager has not decided yet
 *  - progressing  -> manager decided, waiting for HR / Admin to finalize
 *  - approved / rejected -> HR / Admin finalized
 */
export const userStatus = (r) => {
  if (norm(r.finalStatus) !== "pending") return norm(r.finalStatus);
  if (norm(r.managerStatus) === "pending") return "pending";
  return "progressing";
};

export const statusStyles = {
  pending: "bg-yellow-100 text-yellow-700 border border-yellow-300",
  progressing: "bg-blue-100 text-blue-700 border border-blue-300",
  approved: "bg-emerald-100 text-emerald-700 border border-emerald-300",
  rejected: "bg-rose-100 text-rose-700 border border-rose-300",
};

export const Badge = ({ status }) => (
  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${statusStyles[status] || "bg-slate-100 text-slate-700"}`}>
    <span className="w-1.5 h-1.5 rounded-full mr-1.5 bg-current" />
    {status}
  </span>
);
