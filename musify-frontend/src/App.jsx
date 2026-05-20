import { Navigate, Route, Routes } from "react-router-dom";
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
import ArtistProfile from "./pages/artist/Profile";

import AdminLayout from "./layouts/AdminLayout";
import AdminDashboard from "./pages/admin/Dashboard";
import SongsApproval from "./pages/admin/SongsApproval";
import AdminUsers from "./pages/admin/Users";
import AdminCategories from "./pages/admin/Categories";
import AdminLanguages from "./pages/admin/Languages";

import { useAuth } from "./context/AuthContext";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const role = user?.role || user?.userType || user?.user_type || "User";

  if (allowedRoles?.length && !allowedRoles.includes(role)) {
    if (role === "Admin") {
      return <Navigate to="/admin/dashboard" replace />;
    }

    if (role === "Artist") {
      return <Navigate to="/artist/dashboard" replace />;
    }

    return <Navigate to="/user/home" replace />;
  }

  return children;
};

function App() {
  return (
    <div className="min-h-screen bg-[#0b0f1a] text-white">
      <Routes>
        <Route path="/" element={<LandingPage />} />

        {/* Public auth pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* User routes */}
        <Route
          path="/user/home"
          element={
            <ProtectedRoute allowedRoles={["User", "Artist", "Admin"]}>
              <UserHome />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/artist/:id"
          element={
            <ProtectedRoute allowedRoles={["User", "Artist", "Admin"]}>
              <ArtistPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/profile"
          element={
            <ProtectedRoute allowedRoles={["User", "Artist", "Admin"]}>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/liked"
          element={
            <ProtectedRoute allowedRoles={["User", "Artist", "Admin"]}>
              <LikedSongs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/playlists"
          element={
            <ProtectedRoute allowedRoles={["User", "Artist", "Admin"]}>
              <Playlists />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/playlists/:id"
          element={
            <ProtectedRoute allowedRoles={["User", "Artist", "Admin"]}>
              <PlaylistDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/downloads"
          element={
            <ProtectedRoute allowedRoles={["User", "Artist", "Admin"]}>
              <Downloads />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/premium"
          element={
            <ProtectedRoute allowedRoles={["User", "Artist", "Admin"]}>
              <Premium />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user/payment"
          element={
            <ProtectedRoute allowedRoles={["User", "Artist", "Admin"]}>
              <Payment />
            </ProtectedRoute>
          }
        />

        {/* Artist routes */}
        <Route
          path="/artist/dashboard"
          element={
            <ProtectedRoute allowedRoles={["Artist"]}>
              <ArtistDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/artist/upload"
          element={
            <ProtectedRoute allowedRoles={["Artist"]}>
              <UploadSong />
            </ProtectedRoute>
          }
        />
        <Route
          path="/artist/mysongs"
          element={
            <ProtectedRoute allowedRoles={["Artist"]}>
              <MySongs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/artist/profile"
          element={
            <ProtectedRoute allowedRoles={["Artist"]}>
              <ArtistProfile />
            </ProtectedRoute>
          }
        />

        {/* Admin routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="songs-approval" element={<SongsApproval />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="languages" element={<AdminLanguages />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;