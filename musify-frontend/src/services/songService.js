import api from "./api";

const getArray = (res) => {
  const data = res?.data;

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(data?.result)) return data.result;
  if (Array.isArray(data?.songs)) return data.songs;
  if (Array.isArray(data?.pendingSongs)) return data.pendingSongs;
  if (Array.isArray(data?.languages)) return data.languages;
  if (Array.isArray(data?.categories)) return data.categories;

  return [];
};

const normalizeSong = (s) => ({
  id: s.id || s.song_id || s.songId,
  title: s.title || s.song_title || s.songTitle || "Untitled Song",
  artist:
    s.artist ||
    s.artist_name ||
    s.artistName ||
    s.stage_name ||
    s.created_by ||
    s.createdBy ||
    "Unknown Artist",
  image:
    s.image ||
    s.cover_image_url ||
    s.coverImageUrl ||
    s.coverImage ||
    s.thumbnail ||
    "https://via.placeholder.com/400x400?text=Musify",
  audio:
    s.audio ||
    s.audio_url ||
    s.audioUrl ||
    s.file_url ||
    s.fileUrl ||
    "",
  status:
    s.status ||
    s.approval_status ||
    s.approvalStatus ||
    (s.is_approved === true
      ? "Approved"
      : s.is_approved === false
      ? "Pending"
      : "Pending"),
  durationSeconds:
    s.durationSeconds || s.duration_seconds || s.duration || 0,
  description: s.description || "",
  languageId: s.languageId || s.language_id || null,
  downloadedAt: s.downloadedAt || s.downloaded_at || null,
  liked: s.liked ?? s.isLiked ?? true,
  likedAt: s.likedAt || s.liked_at || null,
});

const normalizeLanguage = (l) => ({
  id: l.id || l.language_id || l.languageId || l.value,
  name:
    l.name ||
    l.language_name ||
    l.languageName ||
    l.label ||
    "Unknown Language",
});

const normalizeCategory = (c) => ({
  id: c.id || c.category_id || c.categoryId || c.value,
  name:
    c.name ||
    c.category_name ||
    c.categoryName ||
    c.label ||
    "Unknown Category",
});

const getAllSongs = async () => {
  const res = await api.get("/Songs/approved");
  return getArray(res).map(normalizeSong);
};

const searchSongs = async (keyword) => {
  const res = await api.get("/Songs/search", {
    params: { keyword },
  });
  return getArray(res).map(normalizeSong);
};

const getPendingSongs = async () => {
  const res = await api.get("/Admin/pending-songs");
  return getArray(res).map(normalizeSong);
};

const approveSong = async (songId) => {
  const res = await api.post(`/Admin/approve/${songId}`);
  return res.data;
};

const rejectSong = async (songId) => {
  const res = await api.post(`/Admin/reject/${songId}`);
  return res.data;
};

const uploadSong = async (formData) => {
  const routes = [
    "/songs/upload-with-files",
    "/Songs/upload-with-files",
    "/songs/upload",
    "/Songs/upload",
  ];

  let lastError = null;

  for (const route of routes) {
    try {
      const res = await api.post(route, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return res.data;
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError;
};

const getMySongs = async () => {
  const res = await api.get("/Artist/my-songs");
  return getArray(res).map(normalizeSong);
};

const activatePremium = async (planDays) => {
  const res = await api.post("/User/activate-premium", {
    planDays,
  });
  return res.data;
};

const downloadSong = async (songId) => {
  const res = await api.post(`/Songs/${songId}/download`);
  return res.data;
};

const getMyDownloads = async () => {
  const res = await api.get("/Songs/my-downloads");
  return getArray(res).map(normalizeSong);
};

const likeSong = async (songId) => {
  const res = await api.post(`/Likes/${songId}`);
  return res.data;
};

const unlikeSong = async (songId) => {
  const res = await api.delete(`/Likes/${songId}`);
  return res.data;
};

const getLikedSongs = async () => {
  const res = await api.get("/Likes/my-liked");
  return getArray(res).map(normalizeSong);
};

const createPlaylist = async (name) => {
  const res = await api.post("/Playlist/create", {
    playlistName: name,
    description: "",
    coverImageUrl: "",
    isPublic: true,
  });
  return res.data;
};

const getMyPlaylists = async () => {
  const res = await api.get("/Playlist/my");
  return getArray(res);
};

const addSongToPlaylist = async (playlistId, songId) => {
  const res = await api.post(`/Playlist/${playlistId}/add/${songId}`);
  return res.data;
};

const removeSongFromPlaylist = async (playlistId, songId) => {
  const res = await api.delete(`/Playlist/${playlistId}/remove/${songId}`);
  return res.data;
};

const deletePlaylist = async (playlistId) => {
  const res = await api.delete(`/Playlist/${playlistId}`);
  return res.data;
};

const getPlaylistSongs = async (playlistId) => {
  const res = await api.get(`/Playlist/${playlistId}/songs`);
  return getArray(res).map(normalizeSong);
};

const getMeta = async () => {
  const languageRoutes = [
    "/languages",
    "/Languages",
    "/meta/languages",
    "/meta/get-languages",
  ];

  const categoryRoutes = [
    "/categories",
    "/Categories",
    "/meta/categories",
    "/meta/get-categories",
  ];

  let languages = [];
  let categories = [];

  for (const route of languageRoutes) {
    try {
      const res = await api.get(route);
      const items = getArray(res);
      if (items.length > 0) {
        languages = items.map(normalizeLanguage);
        break;
      }
    } catch {
      // try next
    }
  }

  for (const route of categoryRoutes) {
    try {
      const res = await api.get(route);
      const items = getArray(res);
      if (items.length > 0) {
        categories = items.map(normalizeCategory);
        break;
      }
    } catch {
      // try next
    }
  }

  return {
    languages,
    categories,
  };
};

export default {
  getAllSongs,
  searchSongs,
  getPendingSongs,
  approveSong,
  rejectSong,
  uploadSong,
  getMySongs,
  activatePremium,
  downloadSong,
  getMyDownloads,
  likeSong,
  unlikeSong,
  getLikedSongs,
  createPlaylist,
  getMyPlaylists,
  addSongToPlaylist,
  removeSongFromPlaylist,
  deletePlaylist,
  getPlaylistSongs,
  getMeta,
};