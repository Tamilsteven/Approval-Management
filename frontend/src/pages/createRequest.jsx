import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FilePlus } from 'lucide-react';

const CreateRequest = () => {
  const [datas, setDatas] = useState({
    ename: '',
    empid: '',
    email: '',
    department: '',
    approver: '',
    location: '',
    subject: '',
    urgency: 'low',
    category: 'budget',
    buisness: '',
    cost: '',
    code: '',
    budget: 'yes',
  });

  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setDatas({ ...datas, [e.target.name]: e.target.value });
  };

  const handleclick = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      // Clean and sanitize payload
      const parsedCost = datas.cost ? Number(String(datas.cost).replace(/[^0-9.-]+/g, '')) : 0;
      const payload = {
        ...datas,
        cost: isNaN(parsedCost) ? 0 : parsedCost,
        buisness: datas.buisness || datas.subject || 'Internal Requisition',
      };

      const employee = await axios.post('http://localhost:5001/api/auth/postData', payload);
      alert(employee.data?.msg || 'Request submitted successfully and saved to database!');

      setDatas({
        ename: '',
        empid: '',
        email: '',
        department: '',
        approver: '',
        location: '',
        subject: '',
        urgency: 'low',
        category: 'budget',
        buisness: '',
        cost: '',
        code: '',
        budget: 'yes',
      });

      // Navigate to overview dashboard to see the new request in the table
      navigate('/layout');
    } catch (error) {
      console.error('Submission error:', error);
      alert(error.response?.data?.msg || error.message || 'Failed to submit request to database.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-3 sm:p-6 lg:p-8 max-w-5xl mx-auto">
      <div className="bg-white p-4 sm:p-8 rounded-2xl shadow-sm border border-gray-200">
        <div className="mb-6 sm:mb-8 border-b border-gray-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
              <FilePlus className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Internal Approval Request Form</h1>
              <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                Complete all required fields to submit and record this request directly into the database.
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleclick} className="space-y-6 sm:space-y-8">
          {/* Section 1: Requester Information */}
          <div>
            <h2 className="text-base font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-2 h-4 bg-purple-600 rounded-xs inline-block"></span>
              1. Requester Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              <div className="flex flex-col">
                <label htmlFor="requester_name" className="text-xs font-semibold text-gray-700 mb-1">
                  Requester Full Name *
                </label>
                <input
                  type="text"
                  id="requester_name"
                  value={datas.ename}
                  name="ename"
                  onChange={handleChange}
                  required
                  placeholder="e.g. John Doe"
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white"
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="requester_id" className="text-xs font-semibold text-gray-700 mb-1">
                  Employee ID *
                </label>
                <input
                  type="text"
                  id="requester_id"
                  value={datas.empid}
                  name="empid"
                  onChange={handleChange}
                  required
                  placeholder="EMP-12345"
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white font-mono"
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="email" className="text-xs font-semibold text-gray-700 mb-1">
                  Corporate Email *
                </label>
                <input
                  type="email"
                  id="email"
                  value={datas.email}
                  name="email"
                  onChange={handleChange}
                  required
                  placeholder="johndoe@company.com"
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white"
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="department" className="text-xs font-semibold text-gray-700 mb-1">
                  Department / Business Unit *
                </label>
                <input
                  type="text"
                  id="department"
                  value={datas.department}
                  name="department"
                  onChange={handleChange}
                  required
                  placeholder="Engineering, Marketing, HR..."
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white"
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="manager_name" className="text-xs font-semibold text-gray-700 mb-1">
                  Direct Manager / Approver *
                </label>
                <input
                  type="text"
                  id="manager_name"
                  value={datas.approver}
                  name="approver"
                  onChange={handleChange}
                  required
                  placeholder="Manager's Name"
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white"
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="location" className="text-xs font-semibold text-gray-700 mb-1">
                  Office Location
                </label>
                <select
                  id="location"
                  name="location"
                  value={datas.location}
                  onChange={handleChange}
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-purple-400"
                >
                  <option value="hq">Headquarters (HQ)</option>
                  <option value="remote">Remote (Domestic)</option>
                  <option value="intl">International Office</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2: Request Details */}
          <div className="border-t border-gray-100 pt-6">
            <h2 className="text-base font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-2 h-4 bg-purple-600 rounded-xs inline-block"></span>
              2. Request Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-4">
              <div className="flex flex-col sm:col-span-2">
                <label htmlFor="request_title" className="text-xs font-semibold text-gray-700 mb-1">
                  Request Title / Subject *
                </label>
                <input
                  type="text"
                  id="request_title"
                  value={datas.subject}
                  name="subject"
                  onChange={handleChange}
                  required
                  placeholder="Brief summary of what is being requested"
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white"
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="urgency_level" className="text-xs font-semibold text-gray-700 mb-1">
                  Urgency Level *
                </label>
                <select
                  id="urgency_level"
                  value={datas.urgency}
                  name="urgency"
                  required
                  onChange={handleChange}
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-purple-400"
                >
                  <option value="low">Low (Standard processing)</option>
                  <option value="medium">Medium (Needed within 1 week)</option>
                  <option value="high">High (Critical business impact)</option>
                </select>
              </div>

              <div className="flex flex-col sm:col-span-2 lg:col-span-1">
                <label htmlFor="request_type" className="text-xs font-semibold text-gray-700 mb-1">
                  Category *
                </label>
                <select
                  id="request_type"
                  name="category"
                  value={datas.category}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-purple-400"
                >
                  <option value="budget">Budget/Purchase Expense</option>
                  <option value="project">Project Sign-off / Milestone</option>
                  <option value="travel">Travel / Conference Attendance</option>
                  <option value="contract">Contract / Agreement Review</option>
                  <option value="hr">Policy Exception / HR Request</option>
                  <option value="software">Software / IT Hardware Tooling</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col">
              <label htmlFor="justification" className="text-xs font-semibold text-gray-700 mb-1">
                Business Justification & Impact *
              </label>
              <textarea
                id="justification"
                name="buisness"
                value={datas.buisness}
                onChange={handleChange}
                rows="3"
                required
                placeholder="Explain the business need, ROI, or impact..."
                className="w-full px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white"
              ></textarea>
            </div>
          </div>

          {/* Section 3: Financial Impact */}
          <div className="border-t border-gray-100 pt-6">
            <h2 className="text-base font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-2 h-4 bg-purple-600 rounded-xs inline-block"></span>
              3. Financial Impact & Allocation
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
              <div className="flex flex-col">
                <label htmlFor="estimated_cost" className="text-xs font-semibold text-gray-700 mb-1">
                  Estimated Cost ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={datas.cost}
                  onChange={handleChange}
                  id="estimated_cost"
                  name="cost"
                  placeholder="0.00"
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white"
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="cost_center" className="text-xs font-semibold text-gray-700 mb-1">
                  Cost Center / GL Code
                </label>
                <input
                  type="text"
                  id="cost_center"
                  value={datas.code}
                  onChange={handleChange}
                  name="code"
                  placeholder="e.g., FIN-402"
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white font-mono"
                />
              </div>

              <div className="flex flex-col sm:col-span-2 md:col-span-1">
                <label htmlFor="budget_allocated" className="text-xs font-semibold text-gray-700 mb-1">
                  Is this budgeted?
                </label>
                <select
                  id="budget_allocated"
                  name="budget"
                  value={datas.budget}
                  onChange={handleChange}
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-purple-400"
                >
                  <option value="yes">Yes (Fully approved in annual budget)</option>
                  <option value="partial">Partially Budgeted</option>
                  <option value="no">No (Unbudgeted expense)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto px-8 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl shadow-xs transition-colors cursor-pointer disabled:opacity-50"
            >
              {submitting ? 'Submitting...' : 'Submit Request'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateRequest;
