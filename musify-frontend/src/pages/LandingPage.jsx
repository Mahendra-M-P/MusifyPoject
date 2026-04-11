import { useNavigate } from "react-router-dom";
import {
  FaPlayCircle,
  FaMusic,
  FaHeart,
  FaHeadphones,
  FaCrown,
  FaUsersCog,
  FaCompactDisc,
} from "react-icons/fa";

const LandingPage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <FaMusic className="text-2xl" />,
      title: "Stream Approved Songs",
      description:
        "Listen to a growing collection of artist-uploaded music approved by admin.",
    },
    {
      icon: <FaHeart className="text-2xl" />,
      title: "Like What You Love",
      description:
        "Save your favorite songs and keep your personal music taste in one place.",
    },
    {
      icon: <FaCompactDisc className="text-2xl" />,
      title: "Create Playlists",
      description:
        "Build your own playlists, add songs instantly, and manage them anytime.",
    },
    {
      icon: <FaCrown className="text-2xl" />,
      title: "Premium Downloads",
      description:
        "Unlock premium access to download songs and enjoy extra benefits.",
    },
    {
      icon: <FaHeadphones className="text-2xl" />,
      title: "Immersive Player",
      description:
        "Enjoy a smooth player experience with real streaming and clean controls.",
    },
    {
      icon: <FaUsersCog className="text-2xl" />,
      title: "Role-Based Platform",
      description:
        "Built for users, artists, and admins with a complete content workflow.",
    },
  ];

  const stats = [
    { value: "3", label: "User Roles" },
    { value: "100%", label: "Responsive UI" },
    { value: "Real", label: "Backend Integration" },
    { value: "Fast", label: "Music Discovery" },
  ];

  return (
    <div className="min-h-screen text-white bg-[#0b0f1a] overflow-x-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-blue-500/20 blur-3xl rounded-full" />
        <div className="absolute top-40 right-0 w-80 h-80 bg-purple-500/20 blur-3xl rounded-full" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-cyan-500/10 blur-3xl rounded-full" />
      </div>

      <div className="relative z-10">
        <header className="px-6 md:px-10 lg:px-16 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center shadow-lg">
              <FaPlayCircle className="text-xl" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-wide bg-gradient-to-r from-white via-blue-200 to-purple-300 bg-clip-text text-transparent">
                Musify
              </h1>
              <p className="text-xs text-gray-400 -mt-1">
                Stream. Discover. Feel the Music.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/login")}
              className="px-4 md:px-5 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition"
            >
              Login
            </button>

            <button
              onClick={() => navigate("/register")}
              className="px-4 md:px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 hover:scale-105 transition"
            >
              Register
            </button>
          </div>
        </header>

        <section className="px-6 md:px-10 lg:px-16 pt-10 md:pt-16 pb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-blue-200 mb-6">
                <FaCompactDisc />
                Full-Stack Music Streaming Platform
              </div>

              <h2 className="text-4xl md:text-6xl font-black leading-tight">
                Discover music with a
                <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
                  modern streaming experience
                </span>
              </h2>

              <p className="text-gray-300 text-base md:text-lg mt-6 max-w-2xl leading-8">
                Musify brings artists, listeners, and admins together in one
                complete platform. Upload songs, manage playlists, like tracks,
                stream instantly, and unlock premium downloads — all inside one
                beautiful experience.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <button
                  onClick={() => navigate("/register")}
                  className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 font-semibold hover:scale-[1.03] transition-all duration-300 shadow-xl"
                >
                  Get Started
                </button>

                <button
                  onClick={() => navigate("/login")}
                  className="px-7 py-3.5 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 font-semibold transition-all duration-300"
                >
                  Explore Musify
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white/5 border border-white/10 rounded-2xl p-4"
                  >
                    <h3 className="text-2xl font-bold">{stat.value}</h3>
                    <p className="text-sm text-gray-400 mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="bg-white/5 border border-white/10 rounded-[28px] p-5 md:p-6 shadow-2xl backdrop-blur-xl">
                <div className="bg-gradient-to-br from-[#131b2c] to-[#0f1420] rounded-[24px] p-5 border border-white/5">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="text-sm text-blue-300 uppercase tracking-[0.2em]">
                        Now Trending
                      </p>
                      <h3 className="text-2xl font-bold mt-1">Musify Mix</h3>
                    </div>

                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                      <FaPlayCircle className="text-xl" />
                    </div>
                  </div>

                  <div className="space-y-4">
                    {[
                      {
                        title: "Midnight Echo",
                        artist: "Ariana Blue",
                      },
                      {
                        title: "Neon Dreams",
                        artist: "The Vibes",
                      },
                      {
                        title: "Golden Skies",
                        artist: "Luna Wave",
                      },
                    ].map((track, index) => (
                      <div
                        key={track.title}
                        className="flex items-center gap-4 bg-white/5 border border-white/5 rounded-2xl p-3 hover:bg-white/10 transition"
                      >
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500/80 to-purple-500/80 flex items-center justify-center font-bold">
                          {index + 1}
                        </div>

                        <div className="min-w-0 flex-1">
                          <h4 className="font-semibold truncate">{track.title}</h4>
                          <p className="text-sm text-gray-400 truncate">
                            {track.artist}
                          </p>
                        </div>

                        <button className="px-3 py-2 rounded-xl bg-white/10 text-sm hover:bg-white/15 transition">
                          Play
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 bg-gradient-to-r from-yellow-400/10 to-orange-400/10 border border-yellow-300/10 rounded-2xl p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-yellow-400/20 flex items-center justify-center">
                        <FaCrown className="text-yellow-400" />
                      </div>
                      <div>
                        <h4 className="font-semibold">Premium Benefits</h4>
                        <p className="text-sm text-gray-400">
                          Download songs, manage playlists, and enjoy a richer
                          music experience.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 -right-4 bg-white/5 border border-white/10 rounded-2xl px-4 py-3 backdrop-blur-xl">
                <p className="text-sm text-gray-300">Artist uploads</p>
                <h4 className="text-lg font-bold text-green-300">Live workflow</h4>
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 md:px-10 lg:px-16 pb-20">
          <div className="text-center mb-10">
            <p className="text-sm uppercase tracking-[0.25em] text-blue-300">
              Features
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Everything your music platform needs
            </h2>
            <p className="text-gray-400 mt-3 max-w-2xl mx-auto">
              Musify is designed as a complete experience for listeners,
              artists, and admins.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:bg-white/10 hover:scale-[1.02] transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center mb-5">
                  {feature.icon}
                </div>

                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="text-gray-400 mt-3 leading-7">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="px-6 md:px-10 lg:px-16 pb-20">
          <div className="bg-gradient-to-r from-blue-500/15 to-purple-500/15 border border-white/10 rounded-[32px] p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-5xl font-black leading-tight">
              Ready to experience
              <span className="block bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
                Musify?
              </span>
            </h2>

            <p className="text-gray-300 mt-5 max-w-2xl mx-auto leading-8">
              Join now to stream songs, create playlists, like tracks, and
              explore a music platform built with artists and listeners in mind.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <button
                onClick={() => navigate("/register")}
                className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 font-semibold hover:scale-[1.03] transition-all duration-300"
              >
                Create Account
              </button>

              <button
                onClick={() => navigate("/login")}
                className="px-7 py-3.5 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 font-semibold transition-all duration-300"
              >
                Login Now
              </button>
            </div>
          </div>
        </section>

        <footer className="px-6 md:px-10 lg:px-16 pb-8">
          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
            <p>© 2026 Musify. Built for a complete music streaming experience.</p>
            <p>Users • Artists • Admins</p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default LandingPage;