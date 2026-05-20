import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import songService from "../../services/songService";

const Dashboard = () => {
  const navigate = useNavigate();

  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSongs();
  }, []);

  const loadSongs = async () => {
    try {
      setLoading(true);
      const data = await songService.getMySongs();
      setSongs(Array.isArray(data) ? data : []);
    } catch {
      setSongs([]);
    } finally {
      setLoading(false);
    }
  };

  const getStatusValue = (status) => String(status || "").toLowerCase();

  const approvedSongs = songs.filter(
    (song) => getStatusValue(song.status) === "approved"
  );

  const pendingSongs = songs.filter(
    (song) => getStatusValue(song.status) === "pending"
  );

  const rejectedSongs = songs.filter(
    (song) => getStatusValue(song.status) === "rejected"
  );

  const openMySongs = (filter = "all") => {
    navigate(`/artist/mysongs?status=${filter}`);
  };

  return (
    <div className="min-h-screen bg-[#0b0f1a] text-white p-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Artist Dashboard</h1>
            <p className="text-gray-400">Manage your songs and uploads.</p>
          </div>

          <button
            onClick={loadSongs}
            className="px-5 py-3 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 font-medium"
          >
            Refresh
          </button>
        </div>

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

            {loading ? (
              <p className="text-gray-400 mb-4">Loading...</p>
            ) : (
              <>
                <p className="text-green-400 text-3xl font-bold mb-2">
                  {approvedSongs.length}
                </p>
                <p className="text-gray-400 mb-4">
                  Approved songs available for users.
                </p>
              </>
            )}

            <button
              onClick={() => openMySongs("approved")}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500"
            >
              View Approved Songs
            </button>
          </div>

          <div className="bg-[#121826] rounded-2xl p-6 border border-white/5">
            <h2 className="text-xl font-semibold mb-4">Approval Status</h2>

            {loading ? (
              <p className="text-gray-400">Loading...</p>
            ) : (
              <div className="space-y-3">
                <button
                  onClick={() => openMySongs("approved")}
                  className="w-full text-left px-4 py-3 rounded-xl bg-green-500/10 hover:bg-green-500/20 border border-green-400/10 transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-green-400 font-medium">Approved</span>
                    <span className="text-white font-bold">
                      {approvedSongs.length}
                    </span>
                  </div>
                </button>

                <button
                  onClick={() => openMySongs("pending")}
                  className="w-full text-left px-4 py-3 rounded-xl bg-yellow-500/10 hover:bg-yellow-500/20 border border-yellow-400/10 transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-yellow-400 font-medium">Pending</span>
                    <span className="text-white font-bold">
                      {pendingSongs.length}
                    </span>
                  </div>
                </button>

                <button
                  onClick={() => openMySongs("rejected")}
                  className="w-full text-left px-4 py-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-400/10 transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-red-400 font-medium">Rejected</span>
                    <span className="text-white font-bold">
                      {rejectedSongs.length}
                    </span>
                  </div>
                </button>

                <button
                  onClick={() => openMySongs("all")}
                  className="w-full text-left px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300 font-medium">View All</span>
                    <span className="text-white font-bold">{songs.length}</span>
                  </div>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;