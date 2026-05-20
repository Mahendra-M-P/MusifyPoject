import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import songService from "../../services/songService";

const getStatusClasses = (status) => {
  const value = String(status || "").toLowerCase();

  if (value.includes("approve")) {
    return "bg-green-500/15 text-green-300 border border-green-400/20";
  }

  if (value.includes("reject")) {
    return "bg-red-500/15 text-red-300 border border-red-400/20";
  }

  return "bg-yellow-500/15 text-yellow-300 border border-yellow-400/20";
};

const safeMessage = (value) => {
  if (typeof value === "string") return value;
  if (value == null) return "";
  try {
    return JSON.stringify(value);
  } catch {
    return "Something went wrong.";
  }
};

const getNormalizedStatus = (status) => {
  const value = String(status || "").toLowerCase();

  if (value.includes("approve")) return "approved";
  if (value.includes("reject")) return "rejected";
  return "pending";
};

const MySongs = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedStatus = (searchParams.get("status") || "all").toLowerCase();

  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadSongs();
  }, []);

  const loadSongs = async () => {
    try {
      setLoading(true);
      setMessage("");
      const data = await songService.getMySongs();
      setSongs(Array.isArray(data) ? data : []);
    } catch (error) {
      setSongs([]);
      setMessage(
        safeMessage(
          error?.message ||
            error?.response?.data?.message ||
            error?.response?.data?.Message ||
            "Could not load your songs."
        )
      );
    } finally {
      setLoading(false);
    }
  };

  const filteredSongs = useMemo(() => {
    if (selectedStatus === "all") return songs;
    return songs.filter(
      (song) => getNormalizedStatus(song.status) === selectedStatus
    );
  }, [songs, selectedStatus]);

  const counts = useMemo(() => {
    return {
      all: songs.length,
      approved: songs.filter(
        (song) => getNormalizedStatus(song.status) === "approved"
      ).length,
      pending: songs.filter(
        (song) => getNormalizedStatus(song.status) === "pending"
      ).length,
      rejected: songs.filter(
        (song) => getNormalizedStatus(song.status) === "rejected"
      ).length,
    };
  }, [songs]);

  const changeFilter = (value) => {
    setSearchParams(value === "all" ? {} : { status: value });
  };

  return (
    <div className="min-h-screen bg-[#0b0f1a] text-white p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">My Songs</h1>
            <p className="text-gray-400 mt-2">
              View all your uploaded songs and their approval status.
            </p>
          </div>

          <button
            onClick={loadSongs}
            className="px-5 py-3 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 font-medium"
          >
            Refresh
          </button>
        </div>

        <div className="mb-6 flex flex-wrap gap-3">
          <button
            onClick={() => changeFilter("all")}
            className={`px-4 py-2 rounded-xl border transition ${
              selectedStatus === "all"
                ? "bg-white text-black border-white"
                : "bg-white/5 border-white/10 text-white hover:bg-white/10"
            }`}
          >
            All ({counts.all})
          </button>

          <button
            onClick={() => changeFilter("approved")}
            className={`px-4 py-2 rounded-xl border transition ${
              selectedStatus === "approved"
                ? "bg-green-400 text-black border-green-400"
                : "bg-green-500/10 border-green-400/20 text-green-300 hover:bg-green-500/20"
            }`}
          >
            Approved ({counts.approved})
          </button>

          <button
            onClick={() => changeFilter("pending")}
            className={`px-4 py-2 rounded-xl border transition ${
              selectedStatus === "pending"
                ? "bg-yellow-400 text-black border-yellow-400"
                : "bg-yellow-500/10 border-yellow-400/20 text-yellow-300 hover:bg-yellow-500/20"
            }`}
          >
            Pending ({counts.pending})
          </button>

          <button
            onClick={() => changeFilter("rejected")}
            className={`px-4 py-2 rounded-xl border transition ${
              selectedStatus === "rejected"
                ? "bg-red-400 text-black border-red-400"
                : "bg-red-500/10 border-red-400/20 text-red-300 hover:bg-red-500/20"
            }`}
          >
            Rejected ({counts.rejected})
          </button>
        </div>

        {message && (
          <div className="mb-6 rounded-2xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-gray-300">
            {message}
          </div>
        )}

        {loading ? (
          <div className="bg-[#121826] border border-white/5 rounded-3xl p-10 text-center text-gray-400">
            Loading your songs...
          </div>
        ) : filteredSongs.length === 0 ? (
          <div className="bg-[#121826] border border-white/5 rounded-3xl p-10 text-center">
            <h2 className="text-2xl font-semibold mb-2">No songs found</h2>
            <p className="text-gray-400">
              There are no songs in this filter yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredSongs.map((song) => (
              <div
                key={song.id}
                className="bg-[#121826] border border-white/5 rounded-3xl p-5"
              >
                <div className="flex gap-4">
                  <img
                    src={song.image}
                    alt={song.title}
                    className="w-24 h-24 rounded-2xl object-cover"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h2 className="text-xl font-semibold truncate">
                          {song.title}
                        </h2>
                        <p className="text-gray-400 mt-1 truncate">
                          {song.artist}
                        </p>
                      </div>

                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getStatusClasses(
                          song.status
                        )}`}
                      >
                        {song.status}
                      </span>
                    </div>

                    {song.description ? (
                      <p className="text-gray-400 text-sm mt-3 line-clamp-2">
                        {song.description}
                      </p>
                    ) : (
                      <p className="text-gray-500 text-sm mt-3">
                        No description available.
                      </p>
                    )}

                    <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                      <div className="bg-white/5 rounded-2xl px-4 py-3">
                        <p className="text-gray-400">Duration</p>
                        <p className="font-medium">
                          {song.durationSeconds
                            ? `${song.durationSeconds}s`
                            : "Not available"}
                        </p>
                      </div>

                      <div className="bg-white/5 rounded-2xl px-4 py-3">
                        <p className="text-gray-400">Language ID</p>
                        <p className="font-medium">
                          {song.languageId || "Not set"}
                        </p>
                      </div>
                    </div>

                    {song.audio && (
                      <audio controls className="w-full mt-4" src={song.audio} />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MySongs;