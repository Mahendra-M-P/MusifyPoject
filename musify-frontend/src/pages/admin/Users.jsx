import { useEffect, useState } from "react";
import api from "../../services/api";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      setMessage("");

      const response = await api.get("/Admin/dashboard");
      const dashboard = response?.data || {};

      const profileResponse = await api.get("/User/profile").catch(() => null);
      const currentUser = profileResponse?.data || null;

      setUsers(
        currentUser
          ? [
              {
                id: currentUser.userId || currentUser.user_id || 0,
                userName: currentUser.userName || "Current User",
                email: currentUser.email || "No email",
                userType: currentUser.userType || "Unknown",
                isPremium: currentUser.isPremium || false,
                premiumExpiry: currentUser.premiumExpiry || null,
              },
            ]
          : []
      );

      if (!currentUser) {
        setMessage(
          `Dashboard loaded. Total users: ${dashboard.total_users ?? 0}, total artists: ${
            dashboard.total_artists ?? 0
          }. A dedicated users-list endpoint is not present yet, so only the current user can be shown for now.`
        );
      }
    } catch (error) {
      setUsers([]);
      setMessage(
        error?.response?.data?.message ||
          error?.response?.data?.Message ||
          (typeof error?.response?.data === "string" ? error.response.data : "") ||
          error?.message ||
          "Failed to load users."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0f1a] text-white p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Users</h1>
            <p className="text-gray-400 mt-2">
              View user information available from current backend endpoints.
            </p>
          </div>

          <button
            onClick={loadUsers}
            className="px-5 py-3 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 font-medium"
          >
            Refresh
          </button>
        </div>

        {message && (
          <div className="rounded-2xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-gray-300">
            {message}
          </div>
        )}

        {loading ? (
          <div className="bg-[#121826] border border-white/5 rounded-3xl p-10 text-center text-gray-400">
            Loading users...
          </div>
        ) : users.length === 0 ? (
          <div className="bg-[#121826] border border-white/5 rounded-3xl p-10 text-center">
            <h2 className="text-2xl font-semibold mb-2">No users to show</h2>
            <p className="text-gray-400">
              Add a dedicated backend endpoint later for full user listing.
            </p>
          </div>
        ) : (
          <div className="grid gap-6">
            {users.map((user) => (
              <div
                key={user.id}
                className="bg-[#121826] border border-white/5 rounded-3xl p-6"
              >
                <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
                  <div>
                    <p className="text-sm text-gray-400">User ID</p>
                    <p className="font-semibold mt-1">{user.id}</p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-400">Username</p>
                    <p className="font-semibold mt-1">{user.userName}</p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-400">Email</p>
                    <p className="font-semibold mt-1 break-all">{user.email}</p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-400">Role</p>
                    <p className="font-semibold mt-1">{user.userType}</p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-400">Premium</p>
                    <p className="font-semibold mt-1">
                      {user.isPremium ? "Yes" : "No"}
                    </p>
                  </div>
                </div>

                {user.premiumExpiry && (
                  <div className="mt-4">
                    <p className="text-sm text-gray-400">Premium Expiry</p>
                    <p className="font-semibold mt-1">
                      {new Date(user.premiumExpiry).toLocaleDateString("en-IN")}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Users;