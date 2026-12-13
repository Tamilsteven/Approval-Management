import { useEffect, useState } from 'react';
import axios from 'axios';

const norm = (s) => (s || 'pending').toLowerCase();

const getStatus = (r) => {
  if (norm(r.finalStatus) !== 'pending') return norm(r.finalStatus);
  if (norm(r.managerStatus) === 'pending') return 'pending';
  return 'progressing';
};

const statusStyles = {
  pending: 'bg-yellow-200 text-black',
  progressing: 'bg-blue-200 text-black',
  approved: 'bg-green-300 text-black',
  rejected: 'bg-red-300 text-black',
};

const Myrequest = () => {
  const [getData, setgetData] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const handleChange = (e) => {
    setSearch(e.target.value);
  };

  const handleGet = async () => {
    try {
      const receive = await axios.get('http://localhost:5001/api/auth/fetchData');
      setgetData(receive.data.getter || []);
    } catch (error) {
      console.log(error.response?.data?.msg || error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleGet();
  }, []);

  let data = [...getData];
  if (search) {
    data = data.filter((e) =>
      (e.department && e.department.toLowerCase().includes(search.toLowerCase())) ||
      (e.ename && e.ename.toLowerCase().includes(search.toLowerCase())) ||
      (e.empid && String(e.empid).toLowerCase().includes(search.toLowerCase()))
    );
  }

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
    'Status',
  ];

  return (
    <div className="p-3 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Responsive Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="font-bold text-xl sm:text-2xl text-gray-900">My Requests & Recent History</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">Track real-time approval stages for your requisitions</p>
        </div>
        <div className="w-full sm:w-auto">
          <input
            type="text"
            className="w-full sm:w-72 px-3.5 py-2 text-xs sm:text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white shadow-xs"
            name="search"
            placeholder="Search department, employee, ID..."
            onChange={handleChange}
            value={search}
          />
        </div>
      </div>

      {/* Table Section */}
      <div className="pt-2">
        <div className="flex items-center justify-between mb-2 sm:hidden">
          <span className="text-xs text-gray-400 font-mono">Swipe table &rarr;</span>
          <span className="text-xs text-gray-400">{data.length} records</span>
        </div>

        {loading ? (
          <div className="p-8 text-center text-gray-500 font-medium bg-white rounded-xl border border-gray-200">
            Loading your requests...
          </div>
        ) : data.length === 0 ? (
          <div className="p-8 text-center text-gray-500 font-medium bg-white rounded-xl border border-gray-200">
            No requests found
          </div>
        ) : (
          <div className="relative overflow-x-auto bg-white shadow-xs rounded-xl border border-gray-200">
            <table className="w-full text-xs sm:text-sm text-left min-w-[1000px]">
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
                {data.map((e, i) => {
                  const status = getStatus(e);

                  return (
                    <tr className="bg-white hover:bg-gray-50 transition-colors" key={e._id || i}>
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

export default Myrequest;
