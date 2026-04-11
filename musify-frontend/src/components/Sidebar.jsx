import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaMusic,
  FaUser,
  FaDownload,
  FaListUl,
  FaCrown,
} from "react-icons/fa";

const Sidebar = () => {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
      isActive
        ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white"
        : "text-gray-300 hover:bg-white/5 hover:text-white"
    }`;

  return (
    <div className="w-64 bg-[#121826] p-5 hidden md:flex flex-col gap-6 border-r border-white/5">
      <h1 className="text-2xl font-bold tracking-wide">Musify</h1>

      <nav className="flex flex-col gap-3 mt-4">
        <NavLink to="/user/home" className={linkClass}>
          <FaHome />
          Home
        </NavLink>

        <NavLink to="/user/liked" className={linkClass}>
          <FaMusic />
          Liked Songs
        </NavLink>

        <NavLink to="/user/playlists" className={linkClass}>
          <FaListUl />
          Playlists
        </NavLink>

        <NavLink to="/user/downloads" className={linkClass}>
          <FaDownload />
          Downloads
        </NavLink>

        <NavLink to="/user/premium" className={linkClass}>
          <FaCrown />
          Premium
        </NavLink>

        <NavLink to="/user/profile" className={linkClass}>
          <FaUser />
          Profile
        </NavLink>
      </nav>
    </div>
  );
};

export default Sidebar;