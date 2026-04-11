import { useEffect, useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import SongCard from "../../components/SongCard";
import songService from "../../services/songService";

const Home = () => {
  const [songs, setSongs] = useState([]);
  const [allSongs, setAllSongs] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadSongs();
  }, []);

  useEffect(() => {
    if (loading) return;

    const keyword = searchText.trim();

    const timer = setTimeout(async () => {
      if (!keyword) {
        setSongs(allSongs);
        setMessage("");
        setSearching(false);
        return;
      }

      try {
        setSearching(true);
        setMessage("");
        const data = await songService.searchSongs(keyword);
        setSongs(Array.isArray(data) ? data : []);
      } catch (error) {
        const msg =
          error?.response?.data?.message ||
          error?.response?.data?.Message ||
          (typeof error?.response?.data === "string" ? error.response.data : "") ||
          error?.message ||
          "Search failed.";
        setMessage(msg);
        setSongs([]);
      } finally {
        setSearching(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchText, allSongs, loading]);

  const loadSongs = async () => {
    try {
      setLoading(true);
      setMessage("");
      const data = await songService.getAllSongs();
      const safeSongs = Array.isArray(data) ? data : [];
      setAllSongs(safeSongs);
      setSongs(safeSongs);
    } catch (error) {
      const msg =
        error?.response?.data?.message ||
        error?.response?.data?.Message ||
        (typeof error?.response?.data === "string" ? error.response.data : "") ||
        error?.message ||
        "Failed to load songs.";
      setMessage(msg);
      setAllSongs([]);
      setSongs([]);
    } finally {
      setLoading(false);
    }
  };

  const handleClearSearch = () => {
    setSearchText("");
    setSongs(allSongs);
    setMessage("");
    setSearching(false);
  };

  return (
    <MainLayout>
      <div className="space-y-8">
        <div className="bg-gradient-to-r from-blue-500/15 to-purple-500/10 border border-blue-400/10 rounded-3xl p-6 md:p-8">
          <h1 className="text-3xl md:text-4xl font-bold">Discover Music</h1>
          <p className="text-gray-400 mt-2">
            Search songs by title, artist, language, or description.
          </p>

          <div className="mt-6 flex flex-col md:flex-row gap-3">
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search songs, artists, language..."
              className="flex-1 px-4 py-3 rounded-2xl bg-white/10 text-white border border-white/10 outline-none focus:border-blue-400"
            />

            <button
              onClick={handleClearSearch}
              className="px-6 py-3 rounded-2xl bg-white/10 border border-white/10 font-medium hover:bg-white/15 transition"
            >
              Clear
            </button>
          </div>

          <p className="text-xs text-gray-500 mt-3">
            Search runs automatically while typing.
          </p>
        </div>

        {message && (
          <div className="rounded-2xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-gray-300">
            {message}
          </div>
        )}

        {loading ? (
          <div className="bg-[#121826] rounded-2xl p-10 text-center border border-white/5 text-gray-400">
            Loading songs...
          </div>
        ) : searching ? (
          <div className="bg-[#121826] rounded-2xl p-10 text-center border border-white/5 text-gray-400">
            Searching...
          </div>
        ) : songs.length > 0 ? (
          <>
            <div>
              <h2 className="text-2xl font-semibold">
                {searchText.trim() ? "Search Results" : "Approved Songs"}
              </h2>
              <p className="text-gray-400 mt-1">
                {songs.length} song{songs.length !== 1 ? "s" : ""} found
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {songs.map((song) => (
                <SongCard key={song.id} song={song} songList={songs} />
              ))}
            </div>
          </>
        ) : (
          <div className="bg-[#121826] rounded-2xl p-10 text-center border border-white/5">
            <h2 className="text-2xl font-semibold mb-2">No songs found</h2>
            <p className="text-gray-400">
              Try searching with a different keyword.
            </p>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default Home;