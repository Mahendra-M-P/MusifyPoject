import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0b0f1a] text-white p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">Artist Dashboard</h1>
        <p className="text-gray-400 mb-8">Manage your songs and uploads.</p>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-[#121826] rounded-2xl p-6 border border-white/5">
            <h2 className="text-xl font-semibold mb-2">Upload New Song</h2>
            <p className="text-gray-400 mb-4">
              Add a new song for admin review.
            </p>
            <button
              onClick={() => navigate("/artist/upload")}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500"
            >
              Go to Upload
            </button>
          </div>

          <div className="bg-[#121826] rounded-2xl p-6 border border-white/5">
            <h2 className="text-xl font-semibold mb-2">My Songs</h2>
            <p className="text-gray-400 mb-4">
              View all your uploaded songs and statuses.
            </p>
            <button
              onClick={() => navigate("/artist/mysongs")}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500"
            >
              View Songs
            </button>
          </div>

          <div className="bg-[#121826] rounded-2xl p-6 border border-white/5">
            <h2 className="text-xl font-semibold mb-2">Approval Status</h2>
            <p className="text-gray-400">
              Pending, approved, and rejected songs will show in My Songs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;