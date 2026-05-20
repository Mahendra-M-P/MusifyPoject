import { useEffect, useState } from "react";
import { FaUserCircle, FaMusic, FaSignOutAlt, FaCrown } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import songService from "../../services/songService";

const ArtistProfile = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [profile, setProfile] = useState(null);
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadArtistData();
  }, []);

  const loadArtistData = async () => {
    try {
      setLoading(true);
      setMessage("");

      const [profileRes, songsRes] = await Promise.all([
        songService.getMyProfile().catch(() => null),
        songService.getMySongs().catch(() => []),
      ]);

      setProfile(profileRes || null);
      setSongs(Array.isArray(songsRes) ? songsRes : []);
    } catch (error) {
      setMessage(
        error?.response?.data?.message ||
          error?.response?.data?.Message ||
          (typeof error?.response?.data === "string" ? error.response.data : "") ||
          error?.message ||
          "Failed to load artist profile."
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
    profile?.stageName ||
    profile?.userName ||
    user?.name ||
    user?.userName ||
    "Artist";

  const displayEmail = profile?.email || user?.email || "No email";
  const isPremium = profile?.isPremium || false;

  const approvedCount = songs.filter(
    (song) => String(song.status || "").toLowerCase().includes("approve")
  ).length;

  const pendingCount = songs.filter(
    (song) => String(song.status || "").toLowerCase().includes("pending")
  ).length;

  return (
    <div className="min-h-screen bg-[#0b0f1a] text-white p-6">
      <div className="max-w-5xl mx-auto space-y-8">
        {message && (
          <div className="rounded-2xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-gray-300">
            {message}
          </div>
        )}

        {loading ? (
          <div className="bg-[#121826] rounded-3xl border border-white/5 p-10 text-center text-gray-400">
            Loading artist profile...
          </div>
        ) : (
          <>
            <div className="bg-[#121826] rounded-3xl border border-white/5 p-8">
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className="shrink-0">
                  {profile?.artistImage || profile?.image ? (
                    <img
                      src={profile.artistImage || profile.image}
                      alt={displayName}
                      className="w-28 h-28 rounded-full object-cover border border-white/10"
                    />
                  ) : (
                    <FaUserCircle className="text-8xl text-gray-400" />
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h1 className="text-3xl font-bold">{displayName}</h1>
                    {isPremium && <FaCrown className="text-yellow-400" />}
                  </div>

                  <p className="text-gray-400 mt-2">{displayEmail}</p>

                  <p className="text-blue-300 mt-3">
                    {profile?.userType || "Artist"}
                  </p>

                  <p className="text-gray-300 mt-4 leading-7">
                    {profile?.artistBio || "No artist bio added yet."}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-[#121826] rounded-3xl border border-white/5 p-6">
                <p className="text-sm text-gray-400">Total Songs</p>
                <h2 className="text-3xl font-bold mt-2">{songs.length}</h2>
              </div>

              <div className="bg-[#121826] rounded-3xl border border-white/5 p-6">
                <p className="text-sm text-gray-400">Approved Songs</p>
                <h2 className="text-3xl font-bold mt-2">{approvedCount}</h2>
              </div>

              <div className="bg-[#121826] rounded-3xl border border-white/5 p-6">
                <p className="text-sm text-gray-400">Pending Songs</p>
                <h2 className="text-3xl font-bold mt-2">{pendingCount}</h2>
              </div>
            </div>

            <div className="bg-[#121826] rounded-3xl border border-white/5 p-6">
              <div className="flex items-center gap-3 mb-5">
                <FaMusic className="text-blue-400" />
                <h2 className="text-2xl font-semibold">Recent Uploads</h2>
              </div>

              {songs.length === 0 ? (
                <p className="text-gray-400">No uploaded songs yet.</p>
              ) : (
                <div className="space-y-4">
                  {songs.slice(0, 5).map((song) => (
                    <div
                      key={song.id}
                      className="flex items-center justify-between gap-4 bg-white/5 rounded-2xl px-4 py-3"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold truncate">{song.title}</p>
                        <p className="text-sm text-gray-400 truncate">
                          {song.status || "Pending"}
                        </p>
                      </div>

                      <button
                        onClick={() => navigate("/artist/mysongs")}
                        className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-sm"
                      >
                        View
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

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
    </div>
  );
};

export default ArtistProfile;