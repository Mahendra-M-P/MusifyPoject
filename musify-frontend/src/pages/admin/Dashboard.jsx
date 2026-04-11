import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0b0f1a] text-white p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-gray-400 mt-2">
            Manage approvals, categories, languages, and users.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#121826] rounded-3xl p-6 border border-white/5">
            <h2 className="text-xl font-semibold mb-2">Song Approvals</h2>
            <p className="text-gray-400 mb-4">
              Approve or reject uploaded songs.
            </p>
            <button
              onClick={() => navigate("/admin/songs-approval")}
              className="px-4 py-2 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500"
            >
              Open
            </button>
          </div>

          <div className="bg-[#121826] rounded-3xl p-6 border border-white/5">
            <h2 className="text-xl font-semibold mb-2">Categories</h2>
            <p className="text-gray-400 mb-4">Manage song categories.</p>
            <button
              onClick={() => navigate("/admin/categories")}
              className="px-4 py-2 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500"
            >
              Open
            </button>
          </div>

          <div className="bg-[#121826] rounded-3xl p-6 border border-white/5">
            <h2 className="text-xl font-semibold mb-2">Languages</h2>
            <p className="text-gray-400 mb-4">Manage available languages.</p>
            <button
              onClick={() => navigate("/admin/languages")}
              className="px-4 py-2 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500"
            >
              Open
            </button>
          </div>

          <div className="bg-[#121826] rounded-3xl p-6 border border-white/5">
            <h2 className="text-xl font-semibold mb-2">Users</h2>
            <p className="text-gray-400 mb-4">View registered users.</p>
            <button
              onClick={() => navigate("/admin/users")}
              className="px-4 py-2 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500"
            >
              Open
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;