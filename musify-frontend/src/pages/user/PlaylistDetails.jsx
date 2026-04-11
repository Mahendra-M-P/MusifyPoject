import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import { FaMusic, FaTrash } from "react-icons/fa";
import { usePlayer } from "../../context/PlayerContext";
import songService from "../../services/songService";

const PlaylistDetails = () => {
  const { id } = useParams();
  const { playSong } = usePlayer();

  const [songs, setSongs] = useState([]);
  const [playlistName, setPlaylistName] = useState("Playlist");
  const [loading, setLoading] = useState(true);
  const [removingSongId, setRemovingSongId] = useState(null);

  useEffect(() => {
    loadPlaylistSongs();
  }, [id]);

  const loadPlaylistSongs = async () => {
    try {
      setLoading(true);

      const myPlaylists = await songService.getMyPlaylists();
      const currentPlaylist = (myPlaylists || []).find(
        (p) => String(p.playlist_id || p.id) === String(id)
      );

      if (currentPlaylist) {
        setPlaylistName(
          currentPlaylist.playlist_name || currentPlaylist.name || "Playlist"
        );
      }

      const data = await songService.getPlaylistSongs(id);
      setSongs(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
      setSongs([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveSong = async (songId) => {
    try {
      setRemovingSongId(songId);
      await songService.removeSongFromPlaylist(id, songId);
      setSongs((prev) => prev.filter((song) => song.id !== songId));
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.Message ||
        (typeof error?.response?.data === "string" ? error.response.data : "") ||
        error?.message ||
        "Failed to remove song from playlist";
      alert(message);
    } finally {
      setRemovingSongId(null);
    }
  };

  return (
    <MainLayout>
      <div className="space-y-8">
        <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/10 border border-blue-400/10 rounded-3xl p-6 md:p-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-blue-500/20 flex items-center justify-center">
              <FaMusic className="text-blue-400 text-2xl" />
            </div>

            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-blue-300">
                Your Playlist
              </p>
              <h1 className="text-3xl md:text-4xl font-bold mt-1">
                {playlistName}
              </h1>
              <p className="text-gray-400 mt-2">
                Play and manage songs inside this playlist.
              </p>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="bg-[#121826] rounded-2xl p-10 text-center border border-white/5 text-gray-400">
            Loading playlist songs...
          </div>
        ) : songs.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {songs.map((song) => (
              <div
                key={song.id}
                className="bg-[#121826] p-5 rounded-2xl border border-white/5"
              >
                <div className="flex gap-4">
                  <img
                    src={song.image}
                    alt={song.title}
                    className="w-24 h-24 rounded-2xl object-cover"
                  />

                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold truncate">
                      {song.title}
                    </h3>
                    <p className="text-sm text-gray-400 truncate mt-1">
                      {song.artist}
                    </p>

                    <div className="flex gap-3 mt-4">
                      <button
                        onClick={() => playSong(song, songs)}
                        className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-sm font-medium"
                      >
                        Play
                      </button>

                      <button
                        onClick={() => handleRemoveSong(song.id)}
                        disabled={removingSongId === song.id}
                        className="px-4 py-2 rounded-xl bg-red-500/80 hover:bg-red-600 text-sm font-medium flex items-center gap-2 disabled:opacity-60"
                      >
                        <FaTrash />
                        {removingSongId === song.id ? "Removing..." : "Remove"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-[#121826] rounded-2xl p-10 text-center border border-white/5">
            <h2 className="text-2xl font-semibold mb-2">No songs in playlist</h2>
            <p className="text-gray-400">
              Open Home and click the plus button on any song to add it here.
            </p>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default PlaylistDetails;