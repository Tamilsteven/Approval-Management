import { useEffect, useState } from "react";
import axios from "axios";
import { hrFinalize } from "../api/requestApi.jsx";

const norm = (s) => (s || "pending").toLowerCase();

/**
 * pending      -> manager has not decided yet
 * progressing  -> manager decided, admin has not finalized yet
 * approved / rejected -> admin finalized
 */
const getStatus = (r) => {
  if (norm(r.finalStatus) !== "pending") return norm(r.finalStatus);
  if (norm(r.managerStatus) === "pending") return "pending";
  return "progressing";
};

const statusStyles = {
  pending: "bg-yellow-200 text-black",
  progressing: "bg-blue-200 text-black",
  approved: "bg-green-300 text-black",
  rejected: "bg-red-300 text-black",
};

const Adminboard = () => {
  const [request, setRequest] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  const getData = async () => {
    try {
      const recvieve = await axios.get("http://localhost:5001/api/auth/fetchData");
      setRequest(recvieve.data.getter || []);
    } catch (error) {
      console.log(error.response?.data?.msg || error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const handleFinalizeAction = async (id) => {
    setBusyId(id);
    try {
      await hrFinalize(id);
      await getData();
    } catch (error) {
      alert(error.response?.data?.msg || error.message);
    } finally {
      setBusyId(null);
    }
  };

  // counts for the cards
  const count = (s) => request.filter((r) => getStatus(r) === s).length;

  const cards = [
    { label: "Total Submited", value: request.length, border: "border-slate-500" },
    { label: "Pending", value: count("pending"), border: "border-yellow-400" },
    { label: "In processing", value: count("progressing"), border: "border-blue-400" },
    { label: "Completed", value: count("approved"), border: "border-green-400" },
    { label: "Rejected", value: count("rejected"), border: "border-red-400" },
  ];

  const headers = [
    "E_Name",
    "Email",
    "Emp_id",
    "Department",
    "Approver",
    "Location",
    "Urgency",
    "Category",
    "Buisness",
    "Cost",
    "Code",
    "Budget",
    "Status",
    "Action",
  ];

  return (
    <div className="p-3 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Overview Header */}
      <div className="mb-4 sm:mb-6">
        <h1 className="font-bold text-xl sm:text-2xl text-gray-900">Overview</h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-0.5">Enterprise operations command & global fulfillment ledger</p>
      </div>

      {/* Responsive KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
        {cards.map((c) => (
          <div
            key={c.label}
            className={`w-full text-center font-extrabold text-black bg-white py-5 px-4 border-l-8 rounded-xl shadow-xs transition-transform hover:-translate-y-0.5 ${c.border}`}
          >
            <h2 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-gray-500">{c.label}</h2>
            <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">{loading ? "..." : c.value}</p>
          </div>
        ))}
      </div>

      {/* Table Section */}
      <div className="pt-8 sm:pt-12">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-bold text-lg sm:text-xl text-gray-900">Recent Request</h2>
            <p className="text-xs text-gray-500">Global requisition queues and executive sign-off status</p>
          </div>
          <span className="text-xs text-gray-400 sm:hidden font-mono bg-gray-100 px-2 py-1 rounded">
            Swipe &rarr;
          </span>
        </div>

        {loading ? (
          <div className="p-8 text-center text-gray-500 font-medium bg-white rounded-xl border border-gray-200">
            Loading requests...
          </div>
        ) : request.length === 0 ? (
          <div className="p-8 text-center text-gray-500 font-medium bg-white rounded-xl border border-gray-200">
            No requests found
          </div>
        ) : (
          <div className="relative overflow-x-auto bg-white shadow-xs rounded-xl border border-gray-200">
            <table className="w-full text-xs sm:text-sm text-left min-w-[1050px]">
              <thead className="text-xs sm:text-sm text-white bg-black border-b">
                <tr>
                  {headers.map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 sm:px-6 sm:py-3.5 font-medium whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {request.map((e, i) => {
                  const status = getStatus(e);
                  const isReadyForFinalize = norm(e.managerStatus) !== "pending" && norm(e.finalStatus) === "pending";
                  const isBusy = busyId === e._id;

                  return (
                    <tr key={e._id || i} className="bg-white hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 sm:px-6 sm:py-4 font-medium whitespace-nowrap text-gray-900">{e.ename}</td>
                      <td className="px-4 py-3 sm:px-6 sm:py-4">{e.email}</td>
                      <td className="px-4 py-3 sm:px-6 sm:py-4 font-mono text-xs">{e.empid}</td>
                      <td className="px-4 py-3 sm:px-6 sm:py-4">{e.department}</td>
                      <td className="px-4 py-3 sm:px-6 sm:py-4">{e.approver}</td>
                      <td className="px-4 py-3 sm:px-6 sm:py-4 uppercase text-xs">{e.location}</td>
                      <td className="px-4 py-3 sm:px-6 sm:py-4 capitalize">{e.urgency}</td>
                      <td className="px-4 py-3 sm:px-6 sm:py-4 capitalize">{e.category}</td>
                      <td className="px-4 py-3 sm:px-6 sm:py-4 max-w-[200px] truncate" title={e.buisness}>{e.buisness}</td>
                      <td className="px-4 py-3 sm:px-6 sm:py-4 font-semibold text-emerald-600">
                        {e.cost ? `$${Number(e.cost).toLocaleString()}` : "—"}
                      </td>
                      <td className="px-4 py-3 sm:px-6 sm:py-4 font-mono text-xs">{e.code || "—"}</td>
                      <td className="px-4 py-3 sm:px-6 sm:py-4">{e.budget || "—"}</td>
                      <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap">
                        <span className={`rounded-2xl px-3 py-1 text-xs font-semibold capitalize ${statusStyles[status]}`}>
                          {status}
                        </span>
                      </td>
                      <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap">
                        {isReadyForFinalize ? (
                          <button
                            disabled={isBusy}
                            onClick={() => handleFinalizeAction(e._id)}
                            className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg cursor-pointer transition-colors disabled:opacity-50 shadow-xs"
                          >
                            Final Sign-Off
                          </button>
                        ) : norm(e.finalStatus) === "approved" ? (
                          <span className="text-xs font-semibold text-green-700 bg-green-50 px-2 py-1 rounded border border-green-200">
                            Completed
                          </span>
                        ) : norm(e.finalStatus) === "rejected" || norm(e.managerStatus) === "rejected" ? (
                          <span className="text-xs font-semibold text-red-600 bg-red-50 px-2 py-1 rounded border border-red-200">
                            Rejected
                          </span>
                        ) : (
                          <span className="text-xs font-semibold text-yellow-700 bg-yellow-50 px-2 py-1 rounded border border-yellow-200">
                            Pending Mgr
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Adminboard;
