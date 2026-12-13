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

export default function AdminAudit() {
  const [request, setRequest] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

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

  let list = request;
  if (search) {
    list = list.filter(
      (r) =>
        (r.ename && r.ename.toLowerCase().includes(search.toLowerCase())) ||
        (r.department && r.department.toLowerCase().includes(search.toLowerCase())) ||
        (r.empid && String(r.empid).toLowerCase().includes(search.toLowerCase())) ||
        (r.code && r.code.toLowerCase().includes(search.toLowerCase()))
    );
  }

  const headers = [
    'Audit Ref',
    'E_Name',
    'Email',
    'Emp_id',
    'Department',
    'Approver',
    'Location',
    'Category',
    'Cost',
    'Code',
    'Budget',
    'Manager Review',
    'Final Status',
  ];

  return (
    <div className="p-3 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Responsive Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-bold text-xl sm:text-2xl text-gray-900">Compliance & Audit Ledger</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">Immutable ledger tracking multi-tier stakeholder decisions</p>
        </div>

        <div className="w-full sm:w-auto">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Employee, Code, Dept..."
            className="w-full sm:w-72 px-3.5 py-2 text-xs sm:text-sm bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-xs"
          />
        </div>
      </div>

      <div className="pt-2">
        <div className="flex items-center justify-between mb-2 sm:hidden">
          <span className="text-xs text-gray-400 font-mono">Swipe table &rarr;</span>
          <span className="text-xs text-gray-400">{list.length} audited</span>
        </div>

        {loading ? (
          <div className="p-8 text-center text-gray-500 font-medium bg-white rounded-xl border border-gray-200">
            Loading compliance ledger...
          </div>
        ) : list.length === 0 ? (
          <div className="p-8 text-center text-gray-500 font-medium bg-white rounded-xl border border-gray-200">
            No audit records found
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
                {list.map((e, i) => {
                  const mStatus = norm(e.managerStatus);
                  const fStatus = getStatus(e);
                  const refCode = e.code || `REQ-${String(e._id).slice(-6).toUpperCase()}`;

                  return (
                    <tr key={e._id || i} className="bg-white hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 sm:px-6 sm:py-4 font-mono font-bold text-xs whitespace-nowrap text-purple-700">{refCode}</td>
                      <td className="px-4 py-3 sm:px-6 sm:py-4 font-medium whitespace-nowrap text-gray-900">{e.ename}</td>
                      <td className="px-4 py-3 sm:px-6 sm:py-4">{e.email}</td>
                      <td className="px-4 py-3 sm:px-6 sm:py-4 font-mono text-xs">{e.empid}</td>
                      <td className="px-4 py-3 sm:px-6 sm:py-4">{e.department}</td>
                      <td className="px-4 py-3 sm:px-6 sm:py-4">{e.approver}</td>
                      <td className="px-4 py-3 sm:px-6 sm:py-4 uppercase text-xs">{e.location}</td>
                      <td className="px-4 py-3 sm:px-6 sm:py-4 capitalize">{e.category}</td>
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
