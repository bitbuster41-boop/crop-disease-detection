import { Link, useNavigate, useLocation } from "react-router-dom";
import { supabase } from "../lib/supabase";

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  return (
    <div className="w-64 bg-white border-r flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-3 p-6 font-bold text-xl">
          🌿 PlantGuard
        </div>

        <nav className="px-4 space-y-3">
          <Link
            to="/dashboard"
            className={`block p-3 rounded-lg ${
              location.pathname === "/dashboard"
                ? "bg-green-100 text-green-600"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Dashboard
          </Link>

          <Link
            to="/profile"
            className={`block p-3 rounded-lg ${
              location.pathname === "/profile"
                ? "bg-green-100 text-green-600"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            Profile
          </Link>
        </nav>
      </div>

      <div className="p-6">
        <button
          onClick={handleLogout}
          className="text-red-500 hover:text-red-600 w-full text-left"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
