import { useEffect, useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import SongCard from "../../components/SongCard";
import { FaHeart } from "react-icons/fa";
import songService from "../../services/songService";

const LikedSongs = () => {
  const [likedSongs, setLikedSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadLikedSongs();
  }, []);

  const loadLikedSongs = async () => {
    try {
      setLoading(true);
      setMessage("");
      const data = await songService.getLikedSongs();
      setLikedSongs(Array.isArray(data) ? data : []);
    } catch (error) {
      const msg =
        error?.response?.data?.message ||
        error?.response?.data?.Message ||
        (typeof error?.response?.data === "string" ? error.response.data : "") ||
        error?.message ||
        "Failed to load liked songs.";
      setMessage(msg);
      setLikedSongs([]);
    } finally {
      setLoading(false);
    }
  };

  const handleUnlike = (songId) => {
    setLikedSongs((prev) => prev.filter((song) => song.id !== songId));
  };

  return (
    <MainLayout>
      <div className="space-y-8">
        <div className="bg-gradient-to-r from-pink-500/20 to-red-500/10 border border-pink-400/10 rounded-3xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-pink-500/20 flex items-center justify-center">
                <FaHeart className="text-pink-500 text-2xl" />
              </div>

              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-pink-300">
                  Your Collection
                </p>
                <h1 className="text-3xl md:text-4xl font-bold mt-1">
                  Liked Songs
                </h1>
                <p className="text-gray-400 mt-2">
                  All the songs you loved in one place.
                </p>
              </div>
            </div>

            <button
              onClick={loadLikedSongs}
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

        <section>
          {loading ? (
            <div className="bg-[#121826] rounded-2xl p-10 text-center border border-white/5 text-gray-400">
              Loading liked songs...
            </div>
          ) : likedSongs.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {likedSongs.map((song) => (
                <SongCard
                  key={song.id}
                  song={song}
                  onUnlike={handleUnlike}
                />
              ))}
            </div>
          ) : (
            <div className="bg-[#121826] rounded-2xl p-10 text-center border border-white/5">
              <h2 className="text-2xl font-semibold mb-2">No liked songs yet</h2>
              <p className="text-gray-400">
                Start liking songs and they will appear here.
              </p>
            </div>
          )}
        </section>
      </div>
    </MainLayout>
  );
};

export default LikedSongs;