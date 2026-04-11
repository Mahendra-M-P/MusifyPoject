import { useEffect, useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import { FaPlus, FaMusic, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import songService from "../../services/songService";

const Playlists = () => {
  const navigate = useNavigate();
  const [playlists, setPlaylists] = useState([]);
  const [newPlaylist, setNewPlaylist] = useState("");
  const [deletingPlaylistId, setDeletingPlaylistId] = useState(null);

  useEffect(() => {
    loadPlaylists();
  }, []);

  const loadPlaylists = async () => {
    try {
      const data = await songService.getMyPlaylists();
      setPlaylists(data || []);
    } catch (err) {
      console.error(err);
      setPlaylists([]);
    }
  };

  const handleCreate = async () => {
    if (!newPlaylist.trim()) return;

    try {
      await songService.createPlaylist(newPlaylist);
      setNewPlaylist("");
      loadPlaylists();
    } catch (err) {
      alert("Failed to create playlist");
    }
  };

  const handleDeletePlaylist = async (e, playlistId) => {
    e.stopPropagation();

    const confirmed = window.confirm(
      "Are you sure you want to delete this playlist?"
    );

    if (!confirmed) return;

    try {
      setDeletingPlaylistId(playlistId);
      await songService.deletePlaylist(playlistId);
      setPlaylists((prev) =>
        prev.filter((p) => String(p.playlist_id || p.id) !== String(playlistId))
      );
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.Message ||
        (typeof error?.response?.data === "string" ? error.response.data : "") ||
        error?.message ||
        "Failed to delete playlist";

      alert(message);
    } finally {
      setDeletingPlaylistId(null);
    }
  };

  return (
    <MainLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Your Playlists</h1>
          <p className="text-gray-400 mt-1">
            Create and manage your playlists
          </p>
        </div>

        <div className="bg-[#121826] p-6 rounded-2xl border border-white/5 flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            placeholder="New playlist name..."
            value={newPlaylist}
            onChange={(e) => setNewPlaylist(e.target.value)}
            className="flex-1 px-4 py-3 rounded-xl bg-white/10 text-white border border-white/10"
          />

          <button
            onClick={handleCreate}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500"
          >
            <FaPlus />
            Create
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {playlists.map((p) => {
            const playlistId = p.playlist_id || p.id;
            const playlistName = p.playlist_name || p.name;

            return (
              <div
                key={playlistId}
                onClick={() => navigate(`/user/playlists/${playlistId}`)}
                className="bg-[#121826] p-5 rounded-2xl border border-white/5 hover:bg-[#182133] transition cursor-pointer"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center mb-4">
                    <FaMusic />
                  </div>

                  <button
                    onClick={(e) => handleDeletePlaylist(e, playlistId)}
                    disabled={deletingPlaylistId === playlistId}
                    className="text-gray-300 hover:text-red-400 transition disabled:opacity-60"
                    title="Delete Playlist"
                  >
                    <FaTrash />
                  </button>
                </div>

                <h3 className="text-lg font-semibold">{playlistName}</h3>
                <p className="text-sm text-gray-400 mt-1">
                  {deletingPlaylistId === playlistId
                    ? "Deleting..."
                    : "Open playlist"}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </MainLayout>
  );
};

export default Playlists;