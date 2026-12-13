import { useEffect, useState } from 'react';
import axios from 'axios';

const norm = (s) => (s || 'pending').toLowerCase();

const statusStyles = {
  pending: 'bg-yellow-200 text-black',
  progressing: 'bg-blue-200 text-black',
  approved: 'bg-green-300 text-black',
  rejected: 'bg-red-300 text-black',
};

const getStatus = (r) => {
  if (norm(r.finalStatus) !== 'pending') return norm(r.finalStatus);
  if (norm(r.managerStatus) === 'pending') return 'pending';
  return 'progressing';
};

export default function ManagerHistory() {
  const [request, setRequest] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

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

  // Filter decided requests (managerStatus != 'pending')
  let decided = request.filter((r) => norm(r.managerStatus) !== 'pending');
  if (filter === 'approved') decided = decided.filter((r) => norm(r.managerStatus) === 'approved');
  if (filter === 'rejected') decided = decided.filter((r) => norm(r.managerStatus) === 'rejected');

  const headers = [
    'E_Name',
    'Email',
    'Emp_id',
    'Department',
    'Approver',
    'Location',
    'Urgency',
    'Category',
    'Buisness',
    'Cost',
    'Code',
    'Budget',
    'Manager Decision',
    'Final Status',
  ];

  return (
    <div className="p-3 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Responsive Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-bold text-xl sm:text-2xl text-gray-900">Manager Approval History</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">Historical records of all supervisory decisions</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg cursor-pointer transition-colors ${
              filter === 'all' ? 'bg-black text-white' : 'bg-white text-gray-700 border border-gray-300'
            }`}
          >
            All Decided ({request.filter((r) => norm(r.managerStatus) !== 'pending').length})
          </button>
          <button
            onClick={() => setFilter('approved')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg cursor-pointer transition-colors ${
              filter === 'approved' ? 'bg-green-600 text-white' : 'bg-white text-green-700 border border-green-300'
            }`}
          >
            Approved ({request.filter((r) => norm(r.managerStatus) === 'approved').length})
          </button>
          <button
            onClick={() => setFilter('rejected')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg cursor-pointer transition-colors ${
              filter === 'rejected' ? 'bg-red-600 text-white' : 'bg-white text-red-700 border border-red-300'
            }`}
          >
            Rejected ({request.filter((r) => norm(r.managerStatus) === 'rejected').length})
          </button>
        </div>
      </div>

      <div className="pt-2">
        <div className="flex items-center justify-between mb-2 sm:hidden">
          <span className="text-xs text-gray-400 font-mono">Swipe table &rarr;</span>
          <span className="text-xs text-gray-400">{decided.length} records</span>
        </div>

        {loading ? (
          <div className="p-8 text-center text-gray-500 font-medium bg-white rounded-xl border border-gray-200">
            Loading decision history...
          </div>
        ) : decided.length === 0 ? (
          <div className="p-8 text-center text-gray-500 font-medium bg-white rounded-xl border border-gray-200">
            No decided requests found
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
                {decided.map((e, i) => {
                  const mStatus = norm(e.managerStatus);
                  const fStatus = getStatus(e);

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
                      <td className="px-4 py-3 sm:px-6 sm:py-4 font-mono text-xs">{e.code}</td>
                      <td className="px-4 py-3 sm:px-6 sm:py-4">{e.budget}</td>
                      <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap">
                        <span className={`rounded-2xl px-3 py-1 text-xs font-semibold capitalize ${statusStyles[mStatus]}`}>
                          {mStatus}
                        </span>
                      </td>
                      <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap">
                        <span className={`rounded-2xl px-3 py-1 text-xs font-semibold capitalize ${statusStyles[fStatus]}`}>
                          {fStatus}
                        </span>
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
}
