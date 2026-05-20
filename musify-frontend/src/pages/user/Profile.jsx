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
import songService from "../../services/songService";

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      setLoading(true);
      setMessage("");
      const data = await songService.getMyProfile();
      setProfile(data || null);
    } catch (error) {
      setProfile(null);
      setMessage(
        error?.response?.data?.message ||
          error?.response?.data?.Message ||
          (typeof error?.response?.data === "string" ? error.response.data : "") ||
          error?.message ||
          "Failed to load profile."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const displayName =
    profile?.userName ||
    user?.name ||
    user?.userName ||
    user?.user_name ||
    "Musify User";

  const displayEmail = profile?.email || user?.email || "No email";
  const isPremium = profile?.isPremium || false;
  const expiry = profile?.premiumExpiry
    ? new Date(profile.premiumExpiry).toLocaleDateString("en-IN")
    : null;
  const role = profile?.userType || user?.role || user?.userType || "User";

  return (
    <MainLayout>
      <div className="max-w-3xl mx-auto space-y-8">
        {message && (
          <div className="rounded-2xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-gray-300">
            {message}
          </div>
        )}

        {loading ? (
          <div className="bg-[#121826] p-8 rounded-3xl border border-white/5 text-center text-gray-400">
            Loading profile...
          </div>
        ) : (
          <>
            <div className="bg-[#121826] p-8 rounded-3xl border border-white/5 text-center">
              <div className="flex justify-center mb-4">
                {profile?.image ? (
                  <img
                    src={profile.image}
                    alt={displayName}
                    className="w-24 h-24 rounded-full object-cover border border-white/10"
                  />
                ) : (
                  <FaUserCircle className="text-7xl text-gray-400" />
                )}
              </div>

              <div className="flex items-center justify-center gap-2">
                <h1 className="text-2xl font-bold">{displayName}</h1>
                {isPremium && <FaCrown className="text-yellow-400" />}
              </div>

              <p className="text-gray-400 mt-2">{displayEmail}</p>
              <p className="text-sm text-blue-300 mt-2">{role}</p>

              <button
                type="button"
                className="mt-6 px-5 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center gap-2 mx-auto hover:scale-105 transition"
              >
                <FaEdit />
                Edit Profile
              </button>
            </div>

            {isPremium ? (
              <div className="bg-gradient-to-r from-yellow-400/10 to-orange-400/10 border border-yellow-400/20 p-6 rounded-2xl">
                <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <FaCrown className="text-yellow-400" />
                  Premium Active
                </h2>

                <p className="text-gray-300">Status: Active</p>
                <p className="text-gray-300">
                  Expires on: {expiry || "Not available"}
                </p>
              </div>
            ) : (
              <div className="bg-[#121826] border border-white/5 p-6 rounded-2xl">
                <h2 className="text-xl font-semibold mb-3">Premium Status</h2>
                <p className="text-gray-400 mb-4">
                  You are currently on the free plan.
                </p>

                <button
                  onClick={() => navigate("/user/premium")}
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 font-medium"
                >
                  Get Premium
                </button>
              </div>
            )}

            <button
              onClick={handleLogout}
              className="w-full py-3 rounded-xl bg-red-500/80 hover:bg-red-600 transition flex items-center justify-center gap-2"
            >
              <FaSignOutAlt />
              Logout
            </button>
          </>
        )}
      </div>
    </MainLayout>
  );
};

export default Profile;