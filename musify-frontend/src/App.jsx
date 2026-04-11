import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";

import UserHome from "./pages/user/Home";
import ArtistPage from "./pages/user/ArtistPage";
import Profile from "./pages/user/Profile";
import LikedSongs from "./pages/user/LikedSongs";
import Playlists from "./pages/user/Playlists";
import PlaylistDetails from "./pages/user/PlaylistDetails";
import Downloads from "./pages/user/Downloads";
import Premium from "./pages/user/Premium";
import Payment from "./pages/user/Payment";

import ArtistDashboard from "./pages/artist/Dashboard";
import UploadSong from "./pages/artist/UploadSong";
import MySongs from "./pages/artist/MySongs";

import AdminDashboard from "./pages/admin/Dashboard";
import SongsApproval from "./pages/admin/SongsApproval";

function App() {
  return (
    <div className="min-h-screen bg-[#0b0f1a] text-white">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/user/home" element={<UserHome />} />
        <Route path="/user/artist/:id" element={<ArtistPage />} />
        <Route path="/user/profile" element={<Profile />} />
        <Route path="/user/liked" element={<LikedSongs />} />
        <Route path="/user/playlists" element={<Playlists />} />
        <Route path="/user/playlists/:id" element={<PlaylistDetails />} />
        <Route path="/user/downloads" element={<Downloads />} />
        <Route path="/user/premium" element={<Premium />} />
        <Route path="/user/payment" element={<Payment />} />

        <Route path="/artist/dashboard" element={<ArtistDashboard />} />
        <Route path="/artist/upload" element={<UploadSong />} />
        <Route path="/artist/mysongs" element={<MySongs />} />

        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/songs-approval" element={<SongsApproval />} />
      </Routes>
    </div>
  );
}

export default App;