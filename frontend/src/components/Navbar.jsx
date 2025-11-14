import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

export default function Navbar() {
  const { user, logout } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold cursor-pointer" onClick={() => navigate("/")}>
        GradWay
      </h1>

      <div className="space-x-4 flex items-center">
        <Link to="/">Home</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/colleges">Colleges</Link>
        <Link to="/ai-recommendation">AI Recommendation</Link>
        <Link to="/compare-courses">Compare Courses</Link>
        <Link to="/compare-colleges">Compare Colleges</Link>
        {user && <Link to="/applications">Applications</Link>}
        {user && <Link to="/profile">Profile</Link>}

        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        ) : (
          <button
            onClick={handleLogout}
            className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
