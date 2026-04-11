import { FaStepBackward, FaStepForward, FaPause, FaPlay } from "react-icons/fa";
import { usePlayer } from "../context/PlayerContext";

const Player = () => {
  const {
    audioRef,
    currentTrack,
    isPlaying,
    progress,
    duration,
    togglePlayPause,
    playNext,
    playPrevious,
    handleTimeUpdate,
    handleLoadedMetadata,
    handleSeek,
    handleSongEnd,
    formatTime,
  } = usePlayer();

  return (
    <div className="h-24 bg-[#0a0f18] border-t border-white/5 px-4 md:px-6 shrink-0">
      <div className="h-full flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0 w-[30%]">
          {currentTrack ? (
            <>
              <img
                src={currentTrack.image || "https://via.placeholder.com/100x100?text=Song"}
                alt={currentTrack.title || "Song"}
                className="w-14 h-14 rounded-xl object-cover"
              />
              <div className="min-w-0">
                <h3 className="text-sm md:text-base font-semibold truncate">
                  {currentTrack.title || "Untitled Song"}
                </h3>
                <p className="text-xs md:text-sm text-gray-400 truncate">
                  {currentTrack.artist || "Unknown Artist"}
                </p>
              </div>
            </>
          ) : (
            <div className="text-sm text-gray-400">No song playing</div>
          )}
        </div>

        <div className="flex flex-col items-center justify-center gap-2 w-[40%]">
          <div className="flex items-center gap-5 text-lg">
            <button
              onClick={playPrevious}
              className="text-gray-300 hover:text-white transition"
            >
              <FaStepBackward />
            </button>

            <button
              onClick={togglePlayPause}
              className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition"
            >
              {isPlaying ? <FaPause /> : <FaPlay className="ml-[2px]" />}
            </button>

            <button
              onClick={playNext}
              className="text-gray-300 hover:text-white transition"
            >
              <FaStepForward />
            </button>
          </div>

          <div className="flex items-center gap-3 w-full">
            <span className="text-xs text-gray-400 min-w-[40px]">
              {formatTime(progress)}
            </span>

            <input
              type="range"
              min="0"
              max={duration || 0}
              value={progress}
              onChange={handleSeek}
              className="w-full accent-white"
            />

            <span className="text-xs text-gray-400 min-w-[40px]">
              {formatTime(duration)}
            </span>
          </div>
        </div>

        <div className="hidden md:flex items-center justify-end w-[30%] text-sm text-gray-400">
          {currentTrack ? "Now Playing" : "Musify Player"}
        </div>
      </div>

      {currentTrack?.audio ? (
        <audio
          ref={audioRef}
          src={currentTrack.audio}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={handleSongEnd}
        />
      ) : null}
    </div>
  );
};

export default Player;