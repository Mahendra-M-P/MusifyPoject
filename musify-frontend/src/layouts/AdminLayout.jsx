import { useState } from "react";
import { Outlet, useNavigate, NavLink } from "react-router-dom";
import { IoMenuSharp } from "react-icons/io5";
import { MdDashboard, MdLibraryMusic } from "react-icons/md";
import { FaUsers, FaTags, FaLanguage } from "react-icons/fa";
import { RiLogoutBoxRLine } from "react-icons/ri";

const AdminLayout = () => {
  const [open, setOpen] = useState(true);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("musify_token");
    localStorage.removeItem("musify_user");
    localStorage.removeItem("musify_premium");
    navigate("/login");
  };

  const menu = [
    { name: "Dashboard", path: "/admin/dashboard", icon: <MdDashboard /> },
    { name: "Songs Approval", path: "/admin/songs-approval", icon: <MdLibraryMusic /> },
    { name: "Users", path: "/admin/users", icon: <FaUsers /> },
    { name: "Categories", path: "/admin/categories", icon: <FaTags /> },
    { name: "Languages", path: "/admin/languages", icon: <FaLanguage /> },
  ];

  return (
    <div className="flex min-h-screen bg-[#0b0f1a] text-white">
      <div className={`${open ? "w-64" : "w-20"} bg-[#121826] border-r border-white/10 p-4 transition-all duration-300`}>
        <div className="flex items-center justify-between mb-8">
          {open && <h1 className="text-2xl font-bold text-purple-400">Musify Admin</h1>}
          <button
            onClick={() => setOpen(!open)}
            className="p-2 rounded-lg hover:bg-white/10 transition"
          >
            <IoMenuSharp size={22} />
          </button>
        </div>

        <nav className="space-y-3">
          {menu.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-xl transition ${
                  isActive
                    ? "bg-gradient-to-r from-purple-600 to-blue-500 text-white"
                    : "hover:bg-white/10 text-gray-300"
                }`
              }
            >
              <span className="text-lg">{item.icon}</span>
              {open && <span>{item.name}</span>}
            </NavLink>
          ))}
        </nav>

        <button
          onClick={handleLogout}
          className="mt-10 w-full flex items-center gap-3 px-3 py-3 rounded-xl text-red-300 hover:bg-red-500/10 transition"
        >
          <RiLogoutBoxRLine className="text-lg" />
          {open && <span>Logout</span>}
        </button>
      </div>

      <div className="flex-1 p-6">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;