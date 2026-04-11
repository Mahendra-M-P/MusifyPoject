import { useState } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import songService from "../services/songService";
import { useToast } from "../context/ToastContext";
import LoadingSpinner from "./LoadingSpinner";

const LikeButton = ({
  songId,
  initialLiked = false,
  onLikeChange = null,
}) => {
  const [liked, setLiked] = useState(initialLiked);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const handleToggleLike = async (e) => {
    e.stopPropagation();

    if (!songId || loading) return;

    try {
      setLoading(true);

      if (liked) {
        await songService.unlikeSong(songId);
        setLiked(false);
        if (onLikeChange) onLikeChange(false);
        showToast("Removed from liked songs", "success");
      } else {
        await songService.likeSong(songId);
        setLiked(true);
        if (onLikeChange) onLikeChange(true);
        showToast("Added to liked songs", "success");
      }
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.Message ||
        (typeof error?.response?.data === "string" ? error.response.data : "") ||
        error?.message ||
        "Failed to update like";

      showToast(message, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleToggleLike}
      disabled={loading}
      className="text-xl transition-transform duration-200 hover:scale-110 disabled:opacity-60 min-w-[20px] min-h-[20px] flex items-center justify-center"
      aria-label={liked ? "Unlike song" : "Like song"}
      title={liked ? "Unlike" : "Like"}
    >
      {loading ? (
        <LoadingSpinner size="sm" />
      ) : liked ? (
        <FaHeart className="text-red-500" />
      ) : (
        <FaRegHeart className="text-white" />
      )}
    </button>
  );
};

export default LikeButton;