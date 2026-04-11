import { useEffect, useState } from "react";
import LikeButton from "./LikeButton";
import { FaPlay, FaDownload, FaPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { usePlayer } from "../context/PlayerContext";
import songService from "../services/songService";
import { useToast } from "../context/ToastContext";
import LoadingSpinner from "./LoadingSpinner";

const SongCard = ({ song, songList = [], onUnlike = null }) => {
  const navigate = useNavigate();
  const { playSong } = usePlayer();
  const { showToast } = useToast();

  const [downloading, setDownloading] = useState(false);
  const [playlists, setPlaylists] = useState([]);
  const [showPlaylistPicker, setShowPlaylistPicker] = useState(false);
  const [addingToPlaylist, setAddingToPlaylist] = useState(false);

  useEffect(() => {
    loadPlaylists();
  }, []);

  const loadPlaylists = async () => {
    try {
      const data = await songService.getMyPlaylists();
      setPlaylists(Array.isArray(data) ? data : []);
    } catch {
      setPlaylists([]);
    }
  };

  const triggerBrowserDownload = async (fileUrl, fileName) => {
    const safeName =
      fileName && fileName.trim()
        ? `${fileName.trim()}.mp3`
        : "musify-song.mp3";

    try {
      const response = await fetch(fileUrl);
      if (!response.ok) {
        throw new Error("Failed to fetch file for download.");
      }

      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = safeName;
      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(blobUrl);
    } catch {
      const link = document.createElement("a");
      link.href = fileUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.download = safeName;
      document.body.appendChild(link);
      link.click();
      link.remove();
    }
  };

  const handleDownload = async () => {
    try {
      setDownloading(true);

      await songService.downloadSong(song.id);

      if (!song.audio) {
        showToast("Download recorded, but file URL is missing.", "error");
        return;
      }

      await triggerBrowserDownload(song.audio, song.title);
      showToast("Download started 🎧", "success");
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.Message ||
        (typeof error?.response?.data === "string" ? error.response.data : "") ||
        error?.message ||
        "Download failed";

      if (
        String(message).toLowerCase().includes("premium") ||
        String(message).toLowerCase().includes("only premium users")
      ) {
        showToast("Premium required for downloads", "error");
        navigate("/user/premium");
        return;
      }

      showToast(message, "error");
    } finally {
      setDownloading(false);
    }
  };

  const handleLikeChange = (isLiked) => {
    if (!isLiked && onUnlike) {
      onUnlike(song.id);
    }
  };

  const handleAddToPlaylist = async (playlistId) => {
    try {
      setAddingToPlaylist(true);
      await songService.addSongToPlaylist(playlistId, song.id);
      showToast("Song added to playlist ✅", "success");
      setShowPlaylistPicker(false);
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.Message ||
        (typeof error?.response?.data === "string" ? error.response.data : "") ||
        error?.message ||
        "Failed to add song to playlist";

      showToast(message, "error");
    } finally {
      setAddingToPlaylist(false);
    }
  };

  return (
    <div className="bg-[#121826] rounded-2xl p-4 hover:bg-[#182133] transition shadow-md relative">
      <div className="relative mb-4">
        <img
          src={song.image}
          alt={song.title}
          className="w-full h-44 object-cover rounded-xl"
        />

        <button
          onClick={() => playSong(song, songList)}
          className="absolute bottom-3 right-3 bg-gradient-to-r from-blue-500 to-purple-500 p-3 rounded-full hover:scale-105 transition"
        >
          <FaPlay className="text-white text-sm" />
        </button>
      </div>

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-lg font-semibold text-white truncate">
            {song.title}
          </h3>
          <p className="text-sm text-gray-400 truncate">{song.artist}</p>
        </div>

        <div className="flex gap-3 items-center shrink-0">
          <LikeButton
            songId={song.id}
            initialLiked={song.liked}
            onLikeChange={handleLikeChange}
          />

          <button
            onClick={() => setShowPlaylistPicker((prev) => !prev)}
            className="text-gray-300 hover:text-purple-400 transition min-w-[20px] min-h-[20px] flex items-center justify-center"
            title="Add to Playlist"
          >
            <FaPlus />
          </button>

          <button
            onClick={handleDownload}
            disabled={downloading}
            className="text-gray-300 hover:text-blue-400 transition disabled:opacity-50 min-w-[20px] min-h-[20px] flex items-center justify-center"
            title="Download"
          >
            {downloading ? <LoadingSpinner size="sm" /> : <FaDownload />}
          </button>
        </div>
      </div>

      {showPlaylistPicker && (
        <div className="absolute left-4 right-4 top-[88%] z-20 mt-3 bg-[#0f1522] border border-white/10 rounded-2xl p-3 shadow-xl">
          <p className="text-sm font-medium text-white mb-3">Add to playlist</p>

          {playlists.length === 0 ? (
            <div className="space-y-3">
              <p className="text-sm text-gray-400">No playlists found.</p>
              <button
                onClick={() => navigate("/user/playlists")}
                className="w-full py-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-sm font-medium"
              >
                Create Playlist
              </button>
            </div>
          ) : (
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {playlists.map((playlist) => {
                const playlistId = playlist.playlist_id || playlist.id;
                const playlistName =
                  playlist.playlist_name || playlist.name || "Playlist";

                return (
                  <button
                    key={playlistId}
                    onClick={() => handleAddToPlaylist(playlistId)}
                    disabled={addingToPlaylist}
                    className="w-full text-left px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition text-sm text-white disabled:opacity-60"
                  >
                    {addingToPlaylist ? (
                      <LoadingSpinner size="sm" />
                    ) : (
                      playlistName
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SongCard;