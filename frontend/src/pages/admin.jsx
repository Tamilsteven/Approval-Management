import { useState } from 'react';
import { Link, Outlet, Navigate, useNavigate } from 'react-router-dom';
import { ShieldCheck, LogOut, FileCheck, RotateCcwClock, Menu, X } from 'lucide-react';

const Icon = () => (
  <svg
    className="w-5 h-5 text-gray-500 transition duration-75 dark:text-black group-hover:text-white dark:group-hover:text-white"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="0 0 22 21"
  >
    <path d="M16.975 11H10V4.025a1 1 0 0 0-1.066-.998 8.5 8.5 0 1 0 9.039 9.039 1 1 0 0 0-1-.066h.002Z" />
    <path d="M12.5 0c-.157 0-.311.01-.565.027A1 1 0 0 0 11 1.02V10h8.975a1 1 0 0 0 1-.935c.013-.188.028-.374.028-.565A8.51 8.51 0 0 0 12.5 0Z" />
  </svg>
);

const linkClass =
  "flex items-center p-2 text-gray-900 rounded-lg dark:text-black dark:hover:bg-purple dark:hover:text-white group transition-colors";

const Admin = ({ currentUser }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  // not logged in -> back to login
  if (!currentUser) return <Navigate to="/" replace />;

  const handleSignout = () => {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <div className="antialiased bg-gray-50 dark:bg-gray-100 min-h-screen">
      {/* ---------- Top navbar ---------- */}
      <nav className="fixed top-0 z-50 w-full bg-white border-b border-gray-200 dark:bg-white dark:border-gray-200">
        <div className="px-3 py-2.5 sm:py-3 lg:px-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center justify-start">
              {/* Mobile hamburger menu toggle */}
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                type="button"
                className="inline-flex items-center p-2 text-sm text-gray-500 rounded-lg sm:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-300 cursor-pointer"
                aria-label="Toggle mobile sidebar"
              >
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              <div className="ms-2 flex items-center">
                <h1 className="flex text-base sm:text-lg gap-2 font-semibold text-gray-700 capitalize dark:text-purple items-center">
                  <ShieldCheck className="w-5 h-5 shrink-0" />
                  <span className="truncate">Admin Portal</span>
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-5 relative">
              <div className="text-right hidden sm:block">
                <h1 className="text-sm sm:text-base font-semibold text-gray-700 capitalize dark:text-purple truncate max-w-[160px]">
                  {currentUser.name || 'Admin'}
                </h1>
                <p className="text-xs font-medium text-gray-400 capitalize dark:text-purple">
                  {currentUser.role || 'Admin'}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex text-sm bg-purple-400 rounded-full focus:ring-4 focus:ring-purple-300 cursor-pointer p-0.5"
                aria-expanded={dropdownOpen}
                aria-label="User profile menu"
              >
                <img
                  className="w-8 h-8 rounded-full object-cover"
                  src="https://flowbite.com/docs/images/people/profile-picture-5.jpg"
                  alt="user avatar"
                />
              </button>

              {dropdownOpen && (
                <div
                  className="z-50 absolute right-0 top-11 my-2 w-52 text-base bg-white border border-gray-200 divide-y divide-gray-100 rounded-xl shadow-xl animate-in fade-in zoom-in-95 duration-100"
                >
                  <div className="px-4 py-3">
                    <p className="text-sm font-semibold text-gray-900 truncate">
                      {currentUser.name}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {currentUser.email}
                    </p>
                    <span className="inline-block mt-1 text-[10px] font-bold uppercase tracking-wider bg-purple-100 text-purple-800 px-2 py-0.5 rounded">
                      {currentUser.role || 'Admin'}
                    </span>
                  </div>
                  <ul className="py-1">
                    <li>
                      <Link
                        to="/admin"
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Dashboard
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/admin/queues"
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Fulfillment Queues
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/admin/audit"
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Compliance Audit
                      </Link>
                    </li>
                    <li>
                      <button
                        onClick={handleSignout}
                        className="w-full text-left block px-4 py-2 text-sm text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        Sign out
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* ---------- Mobile Backdrop Overlay ---------- */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 backdrop-blur-[2px] sm:hidden transition-opacity"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* ---------- Responsive Sidebar (3 Nav Links Only) ---------- */}
      <aside
        id="logo-sidebar"
        className={`fixed top-0 left-0 z-40 w-64 h-screen pt-16 sm:pt-20 transition-transform duration-200 bg-white border-r border-gray-200 sm:translate-x-0 dark:bg-white ${
          sidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
        }`}
        aria-label="Sidebar"
      >
        <div className="h-full px-3 pb-4 overflow-y-auto bg-white flex flex-col justify-between">
          <div>
            <div className="sm:hidden flex items-center justify-between pb-3 pt-2 px-2 border-b border-gray-100 mb-3">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Admin Navigation</span>
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-1 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                aria-label="Close sidebar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <ul className="space-y-2 font-medium">
              <li>
                <Link to="/admin" onClick={() => setSidebarOpen(false)} className={linkClass}>
                  <Icon />
                  <span className="ms-3">Dashboard</span>
                </Link>
              </li>
              <li>
                <Link to="/admin/queues" onClick={() => setSidebarOpen(false)} className={linkClass}>
                  <FileCheck className="w-5 h-5 shrink-0" />
                  <span className="ms-3">Fulfillment Queues</span>
                </Link>
              </li>
              <li>
                <Link to="/admin/audit" onClick={() => setSidebarOpen(false)} className={linkClass}>
                  <RotateCcwClock className="w-5 h-5 shrink-0" />
                  <span className="ms-3">Compliance Audit</span>
                </Link>
              </li>
              <li>
                <button
                  onClick={handleSignout}
                  className={`w-full text-left ${linkClass} cursor-pointer text-red-600 dark:text-red-600 hover:text-red-700`}
                >
                  <LogOut className="w-5 h-5 shrink-0" />
                  <span className="ms-3">Signout</span>
                </button>
              </li>
            </ul>
          </div>

          <div className="mt-auto pt-6 text-xs text-gray-400 text-center border-t border-gray-100">
            &copy; Copy rights 2025-2026
          </div>
        </div>
      </aside>

      {/* ---------- Main Content Area ---------- */}
      <div className="p-2 sm:p-4 sm:ml-64 transition-all">
        <div className="mt-14 sm:mt-16">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Admin;
