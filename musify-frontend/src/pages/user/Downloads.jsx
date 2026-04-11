import { useEffect, useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import SongCard from "../../components/SongCard";
import { FaDownload } from "react-icons/fa";
import songService from "../../services/songService";

const Downloads = () => {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadDownloads();
  }, []);

  const loadDownloads = async () => {
    try {
      setLoading(true);
      setMessage("");
      const data = await songService.getMyDownloads();
      setSongs(Array.isArray(data) ? data : []);
    } catch (error) {
      const msg =
        error?.response?.data?.message ||
        error?.response?.data?.Message ||
        (typeof error?.response?.data === "string" ? error.response.data : "") ||
        error?.message ||
        "Failed to load downloads.";
      setMessage(msg);
      setSongs([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="space-y-8">
        <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/10 border border-blue-400/10 rounded-3xl p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <FaDownload /> Downloaded Songs
            </h1>

            <button
              onClick={loadDownloads}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 font-medium"
            >
              Refresh
            </button>
          </div>
        </div>

        {message && (
          <div className="rounded-2xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-gray-300">
            {message}
          </div>
        )}

        {loading ? (
          <div className="bg-[#121826] rounded-2xl p-10 text-center border border-white/5 text-gray-400">
            Loading downloads...
          </div>
        ) : songs.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {songs.map((song) => (
              <SongCard key={`${song.id}-${song.downloadedAt || ""}`} song={song} />
            ))}
          </div>
        ) : (
          <div className="bg-[#121826] rounded-2xl p-10 text-center border border-white/5">
            <h2 className="text-2xl font-semibold mb-2">No downloads yet</h2>
            <p className="text-gray-400">
              Premium users can download songs and they will appear here.
            </p>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default Downloads;