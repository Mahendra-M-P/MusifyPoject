import { useEffect, useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import {
  FaUserCircle,
  FaCrown,
  FaEdit,
  FaSignOutAlt,
} from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [isPremium, setIsPremium] = useState(false);
  const [plan, setPlan] = useState(null);
  const [expiry, setExpiry] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("musify_premium"));

    if (!data) return;

    const now = new Date();
    const expiryDate = new Date(data.expiry);

    if (now < expiryDate) {
      setIsPremium(true);
      setPlan(data.plan);
      setExpiry(expiryDate.toLocaleDateString("en-IN"));
    } else {
      localStorage.removeItem("musify_premium");
    }
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const displayName =
    user?.name || user?.userName || user?.user_name || "Musify User";
  const displayEmail = user?.email || "No email";

  return (
    <MainLayout>
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="bg-[#121826] p-8 rounded-3xl border border-white/5 text-center">
          <div className="flex justify-center mb-4">
            <FaUserCircle className="text-6xl text-gray-400" />
          </div>

          <div className="flex items-center justify-center gap-2">
            <h1 className="text-2xl font-bold">{displayName}</h1>
            {isPremium && <FaCrown className="text-yellow-400" />}
          </div>

          <p className="text-gray-400 mt-2">{displayEmail}</p>

          <button className="mt-6 px-5 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center gap-2 mx-auto hover:scale-105 transition">
            <FaEdit />
            Edit Profile
          </button>
        </div>

        {isPremium && (
          <div className="bg-gradient-to-r from-yellow-400/10 to-orange-400/10 border border-yellow-400/20 p-6 rounded-2xl">
            <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
              <FaCrown className="text-yellow-400" />
              Premium Active
            </h2>

            <p className="text-gray-300">Plan: {plan}</p>
            <p className="text-gray-300">Expires on: {expiry}</p>
          </div>
        )}

        <button
          onClick={handleLogout}
          className="w-full py-3 rounded-xl bg-red-500/80 hover:bg-red-600 transition flex items-center justify-center gap-2"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>
    </MainLayout>
  );
};

export default Profile;