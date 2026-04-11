import { useEffect, useState } from "react";
import songService from "../../services/songService";

const SongsApproval = () => {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadPendingSongs();
  }, []);

  const loadPendingSongs = async () => {
    try {
      setLoading(true);
      setMessage("");
      const data = await songService.getPendingSongs();
      setSongs(Array.isArray(data) ? data : []);
    } catch (error) {
      setSongs([]);
      setMessage(
        error?.response?.data?.message ||
          error?.response?.data?.Message ||
          error?.response?.data ||
          error?.message ||
          "Could not load pending songs."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (songId) => {
    try {
      setActionLoadingId(songId);
      setMessage("");
      await songService.approveSong(songId);
      setSongs((prev) => prev.filter((song) => song.id !== songId));
      setMessage("Song approved successfully.");
    } catch (error) {
      setMessage(
        error?.response?.data?.message ||
          error?.response?.data?.Message ||
          error?.response?.data ||
          error?.message ||
          "Failed to approve song."
      );
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleReject = async (songId) => {
    try {
      setActionLoadingId(songId);
      setMessage("");
      await songService.rejectSong(songId);
      setSongs((prev) => prev.filter((song) => song.id !== songId));
      setMessage("Song rejected successfully.");
    } catch (error) {
      setMessage(
        error?.response?.data?.message ||
          error?.response?.data?.Message ||
          error?.response?.data ||
          error?.message ||
          "Failed to reject song."
      );
    } finally {
      setActionLoadingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0f1a] text-white p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Songs Approval</h1>
          <p className="text-gray-400 mt-2">
            Review artist uploads and approve or reject songs.
          </p>
        </div>

        {message && (
          <div className="mb-6 rounded-2xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-gray-300">
            {message}
          </div>
        )}

        {loading ? (
          <div className="bg-[#121826] rounded-3xl border border-white/5 p-10 text-center text-gray-400">
            Loading pending songs...
          </div>
        ) : songs.length === 0 ? (
          <div className="bg-[#121826] rounded-3xl border border-white/5 p-10 text-center">
            <h2 className="text-2xl font-semibold mb-2">No pending songs</h2>
            <p className="text-gray-400">
              Either all songs are already reviewed or the pending songs route is different.
            </p>

            <button
              onClick={loadPendingSongs}
              className="mt-5 px-5 py-3 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500"
            >
              Refresh
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {songs.map((song) => {
              const isProcessing = actionLoadingId === song.id;

              return (
                <div
                  key={song.id}
                  className="bg-[#121826] rounded-3xl border border-white/5 p-5"
                >
                  <div className="flex gap-4">
                    <img
                      src={song.image}
                      alt={song.title}
                      className="w-24 h-24 rounded-2xl object-cover"
                    />

                    <div className="flex-1 min-w-0">
                      <h2 className="text-xl font-semibold truncate">{song.title}</h2>
                      <p className="text-gray-400 mt-1 truncate">{song.artist}</p>

                      {song.description && (
                        <p className="text-sm text-gray-400 mt-3 line-clamp-2">
                          {song.description}
                        </p>
                      )}

                      <div className="mt-4 flex flex-wrap gap-3 text-sm">
                        <div className="bg-white/5 rounded-2xl px-4 py-2">
                          Duration:{" "}
                          <span className="text-white">
                            {song.durationSeconds
                              ? `${song.durationSeconds}s`
                              : "N/A"}
                          </span>
                        </div>

                        <div className="bg-white/5 rounded-2xl px-4 py-2">
                          Status: <span className="text-yellow-300">Pending</span>
                        </div>
                      </div>

                      {song.audio && (
                        <audio controls className="w-full mt-4" src={song.audio} />
                      )}

                      <div className="flex gap-3 mt-5">
                        <button
                          onClick={() => handleApprove(song.id)}
                          disabled={isProcessing}
                          className="flex-1 py-3 rounded-2xl bg-green-500/85 hover:bg-green-600 transition font-semibold disabled:opacity-60"
                        >
                          {isProcessing ? "Processing..." : "Approve"}
                        </button>

                        <button
                          onClick={() => handleReject(song.id)}
                          disabled={isProcessing}
                          className="flex-1 py-3 rounded-2xl bg-red-500/85 hover:bg-red-600 transition font-semibold disabled:opacity-60"
                        >
                          {isProcessing ? "Processing..." : "Reject"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default SongsApproval;