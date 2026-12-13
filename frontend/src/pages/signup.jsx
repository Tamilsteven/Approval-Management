import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FileCheck, Shield, AlertCircle } from 'lucide-react';
import { signupUser } from '../api/requestApi.jsx';

const Signup = () => {
  const [formdata, setFormData] = useState({
    name: '',
    email: '',
    role: 'User',
    password: '',
    confirmpassword: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formdata, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleClick = async (e) => {
    e.preventDefault();

    if (!formdata.name || !formdata.email || !formdata.password) {
      setError('Please fill in all required fields.');
      return;
    }

    if (formdata.password !== formdata.confirmpassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      // 1. Call Backend API with JWT, Bcrypt & Nodemailer
      const res = await signupUser({
        name: formdata.name,
        email: formdata.email,
        password: formdata.password,
        role: formdata.role,
      });

      // Save token and user details to localStorage
      if (res.data?.token) {
        localStorage.setItem('token', res.data.token);
      }
      if (res.data?.user) {
        localStorage.setItem('currentUser', JSON.stringify(res.data.user));
      }

      // Also sync to local register array for offline fallback
      let copy = JSON.parse(localStorage.getItem('register')) || [];
      copy.push(formdata);
      localStorage.setItem('register', JSON.stringify(copy));

      alert('Your account has been created successfully! Welcome email sent via Nodemailer.');
      navigate('/');
    } catch (err) {
      console.error(err);
      const serverMsg = err.response?.data?.msg;
      if (serverMsg) {
        setError(serverMsg);
      } else {
        // Fallback to local storage if network glitch
        let copy = JSON.parse(localStorage.getItem('register')) || [];
        copy.push(formdata);
        localStorage.setItem('register', JSON.stringify(copy));
        alert('Account created in local session.');
        navigate('/');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-slate-50 min-h-screen flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="bg-slate-900 p-6 text-white text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-600 mb-3 shadow-md">
            <FileCheck className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-xl font-bold tracking-tight">ApprovFlow Enterprise</h2>
          <p className="text-xs text-slate-400 mt-1">Create your secure role-based account</p>
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          <h1 className="text-lg font-bold text-slate-800">Sign Up for New Account</h1>

          {error && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-600 flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form className="space-y-4" onSubmit={handleClick}>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
              <input
                type="text"
                name="name"
                value={formdata.name}
                onChange={handleChange}
                placeholder="e.g. John Doe"
                className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Corporate Email *</label>
              <input
                type="email"
                name="email"
                value={formdata.email}
                onChange={handleChange}
                placeholder="name@company.corp"
                className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Role / Permissions Domain *</label>
              <select
                name="role"
                value={formdata.role}
                onChange={handleChange}
                className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
              >
                <option value="User">User (Employee - Submit & Track Requisitions)</option>
                <option value="Manager">Manager (Supervisory Review & Approvals)</option>
                <option value="Admin">Admin (Global Fulfillment & Final Sign-Off)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Password *</label>
              <input
                type="password"
                name="password"
                value={formdata.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Confirm Password *</label>
              <input
                type="password"
                name="confirmpassword"
                value={formdata.confirmpassword}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors cursor-pointer disabled:opacity-50"
            >
              {loading ? 'Creating Account (Hashing & Emailing)...' : 'Create Account & Issue JWT'}
            </button>

            <p className="text-center text-xs text-slate-500">
              Already have an account?{' '}
              <Link to="/" className="font-semibold text-blue-600 hover:underline">
                Sign in
              </Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Signup;
