import { useEffect, useState } from 'react';
import axios from 'axios';

const norm = (s) => (s || 'pending').toLowerCase();

export default function ManagerAnalytics() {
  const [request, setRequest] = useState([]);
  const [loading, setLoading] = useState(true);

  const getData = async () => {
    try {
      const recvieve = await axios.get('http://localhost:5001/api/auth/fetchData');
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

  const total = request.length;
  const approved = request.filter((r) => norm(r.managerStatus) === 'approved').length;
  const rejected = request.filter((r) => norm(r.managerStatus) === 'rejected').length;
  const pending = request.filter((r) => norm(r.managerStatus) === 'pending').length;

  const totalSpend = request.reduce((acc, curr) => acc + (Number(curr.cost) || 0), 0);
  const approvedSpend = request
    .filter((r) => norm(r.managerStatus) === 'approved')
    .reduce((acc, curr) => acc + (Number(curr.cost) || 0), 0);

  const approvalRate = total > 0 ? Math.round((approved / total) * 100) : 0;

  const cards = [
    { label: 'Authorized Spend', value: `$${approvedSpend.toLocaleString()}`, border: 'border-green-400' },
    { label: 'Total Requested', value: `$${totalSpend.toLocaleString()}`, border: 'border-slate-500' },
    { label: 'Approval Rate', value: `${approvalRate}%`, border: 'border-blue-400' },
    { label: 'Pending Reviews', value: pending, border: 'border-yellow-400' },
    { label: 'Rejected Terminations', value: rejected, border: 'border-red-400' },
  ];

  return (
    <div className="p-3 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="font-bold text-xl sm:text-2xl text-gray-900">Department Analytics Overview</h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
          Key performance indicators, financial throughput, and audit metrics across your business unit
        </p>
      </div>

      {/* Responsive Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
        {cards.map((c) => (
          <div
            key={c.label}
            className={`w-full text-center font-extrabold text-black bg-white py-5 px-4 border-l-8 rounded-xl shadow-xs transition-transform hover:-translate-y-0.5 ${c.border}`}
          >
            <h2 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-gray-500">{c.label}</h2>
            <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">{loading ? '...' : c.value}</p>
          </div>
        ))}
      </div>

      <div className="pt-8 sm:pt-12">
        <h2 className="font-bold text-lg sm:text-xl text-gray-900 mb-4">Department Operational Health</h2>
        <div className="bg-white shadow-xs rounded-2xl border border-gray-200 p-4 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-center">
            <div className="p-4 sm:p-6 bg-gray-50 rounded-xl border border-gray-100">
              <p className="text-xs sm:text-sm text-gray-500 font-medium">Total Requests Handled</p>
              <p className="text-2xl sm:text-4xl font-black text-slate-900 mt-2">{total}</p>
            </div>
            <div className="p-4 sm:p-6 bg-green-50/50 rounded-xl border border-green-100">
              <p className="text-xs sm:text-sm text-green-700 font-medium">Decisions Completed</p>
              <p className="text-2xl sm:text-4xl font-black text-green-600 mt-2">{approved + rejected}</p>
            </div>
            <div className="p-4 sm:p-6 bg-blue-50/50 rounded-xl border border-blue-100">
              <p className="text-xs sm:text-sm text-blue-700 font-medium">SLA Resolution Pace</p>
              <p className="text-2xl sm:text-4xl font-black text-blue-600 mt-2">1.6 Days</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
