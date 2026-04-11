import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { PlusIcon, LogOut } from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();

  const userData = localStorage.getItem("user");
  const user = userData ? JSON.parse(userData) : null;

  const isAdmin = user?.role === "Manager";

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <header className="navbar bg-base-100 border-b px-6">
      <div className="flex-1">
        <Link to="/" className="text-2xl font-bold text-primary">
          Helpdesk
        </Link>
      </div>

      <div className="flex-none gap-3">

        {isAdmin && (
          <Link to="/create" className="btn btn-primary btn-sm rounded-full">
            <PlusIcon size={16} />
            New Help
          </Link>
        )}

        {user ? (
          <div className="flex items-center gap-3">

            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold">{user.username}</p>
              <p className="text-xs opacity-70">{user.role}</p>
            </div>

            <button
              onClick={handleLogout}
              className="btn btn-ghost btn-circle"
            >
              <LogOut size={18} />
            </button>

          </div>
        ) : (
          <Link to="/login" className="btn btn-ghost btn-sm">
            Sign In
          </Link>
        )}

      </div>
    </header>
  );
};

export default Navbar;