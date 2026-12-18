
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  BriefcaseBusiness,
  House,
  Search,
  LayoutDashboard,
  FileText,
  LogIn,
  UserPlus,
  LogOut
} from "lucide-react";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <BriefcaseBusiness size={25} />
        <span>JobConnect</span>
      </Link>

      <div className="nav-links">
        <Link to="/"><House size={17} /> Home</Link>
        <Link to="/jobs"><Search size={17} /> Find Jobs</Link>

        {user && (
          <Link to="/dashboard">
            <LayoutDashboard size={17} /> Dashboard
          </Link>
        )}

        {user?.role === "jobseeker" && (
          <Link to="/my-applications">
            <FileText size={17} /> Applications
          </Link>
        )}

        {user ? (
          <button onClick={handleLogout}>
            <LogOut size={17} /> Logout
          </button>
        ) : (
          <>
            <Link to="/login"><LogIn size={17} /> Login</Link>
            <Link to="/register" className="nav-button">
              <UserPlus size={17} /> Get Started
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

