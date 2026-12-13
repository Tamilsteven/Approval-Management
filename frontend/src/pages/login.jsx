import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FileCheck, AlertCircle, Shield } from 'lucide-react';
import { loginUser } from '../api/requestApi.jsx';

const Login = ({ setCurrentUser }) => {
  const navigate = useNavigate();
  const [curdetails, setCurdetails] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setCurdetails({ ...curdetails, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleClick = async (e) => {
    e.preventDefault();
    setError('');

    if (!curdetails.email || !curdetails.password) {
      setError('Please enter both email and password.');
      return;
    }

    setLoading(true);

    try {
      // 1. Try Backend JWT + Bcrypt Login
      const res = await loginUser({
        email: curdetails.email,
        password: curdetails.password,
      });

      const { token, user } = res.data;

      // Save JWT token and user session
      localStorage.setItem('token', token);
      localStorage.setItem('currentUser', JSON.stringify(user));
      setCurrentUser(user);

      // Navigate based on verified role
      const rLower = (user.role || '').toLowerCase();
      if (rLower === 'admin') {
        navigate('/admin');
      } else if (rLower === 'manager') {
        navigate('/manager');
      } else {
        navigate('/layout');
      }
    } catch (err) {
      console.error(err);
      const serverMsg = err.response?.data?.msg;

      // Fallback check against local session register
      const localUsers = JSON.parse(localStorage.getItem('register')) || [];
      const matchLocal = localUsers.find(
        (u) => u.email === curdetails.email && u.password === curdetails.password
      );

      if (matchLocal) {
        const sessionUser = {
          name: matchLocal.name,
          email: matchLocal.email,
          role: matchLocal.role,
        };
        localStorage.setItem('currentUser', JSON.stringify(sessionUser));
        setCurrentUser(sessionUser);

        const rLower = (matchLocal.role || '').toLowerCase();
        if (rLower === 'admin') navigate('/admin');
        else if (rLower === 'manager') navigate('/manager');
        else navigate('/layout');
      } else {
        setError(serverMsg || 'Invalid email or password.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-slate-50 min-h-screen flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="bg-slate-900 p-6 text-white text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-600 mb-3 shadow-md">
            <FileCheck className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-xl font-bold tracking-tight">ApprovFlow Enterprise</h2>
          <p className="text-xs text-slate-400 mt-1">Sign in with your corporate credentials</p>
        </div>

        {/* Form Body */}
        <div className="p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-bold text-slate-800">Sign In</h1>
            <span className="text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-blue-700 px-2 py-0.5 rounded border border-blue-200">
              JWT & Bcrypt Secured
            </span>
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-600 flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form className="space-y-4" onSubmit={handleClick}>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Corporate Email</label>
              <input
                type="email"
                name="email"
                value={curdetails.email}
                onChange={handleChange}
                placeholder="name@company.corp"
                className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
              <input
                type="password"
                name="password"
                value={curdetails.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500">
              <label className="flex items-center space-x-1.5 cursor-pointer">
                <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                <span>Remember me</span>
              </label>
              <span className="text-blue-600 hover:underline cursor-pointer">Forgot password?</span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition-colors cursor-pointer disabled:opacity-50"
            >
              {loading ? 'Authenticating...' : 'Sign In'}
            </button>

            <p className="text-center text-xs text-slate-500">
              Don’t have an account yet?{' '}
              <Link to="/signup" className="font-semibold text-blue-600 hover:underline">
                Sign up
              </Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Login;
