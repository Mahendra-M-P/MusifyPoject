import { useParams } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import SongCard from "../../components/SongCard";

const artistData = {
  1: {
    id: 1,
    name: "Ariana Blue",
    genre: "Pop / Indie",
    bio: "Ariana Blue creates emotional pop melodies with a modern indie feel.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=80",
    songs: [
      {
        id: 11,
        title: "Midnight Echo",
        artist: "Ariana Blue",
        image:
          "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800&q=80",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
        liked: false,
      },
      {
        id: 12,
        title: "Velvet Light",
        artist: "Ariana Blue",
        image:
          "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800&q=80",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
        liked: true,
      },
    ],
  },
  2: {
    id: 2,
    name: "The Vibes",
    genre: "Electronic",
    bio: "The Vibes blend neon synths with high-energy electronic beats.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=80",
    songs: [
      {
        id: 21,
        title: "Neon Dreams",
        artist: "The Vibes",
        image:
          "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=800&q=80",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
        liked: false,
      },
      {
        id: 22,
        title: "Electric Night",
        artist: "The Vibes",
        image:
          "https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=800&q=80",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
        liked: false,
      },
    ],
  },
  3: {
    id: 3,
    name: "Luna Wave",
    genre: "Dream Pop",
    bio: "Luna Wave is known for soft vocals and atmospheric soundscapes.",
    image:
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=1200&q=80",
    songs: [
      {
        id: 31,
        title: "Golden Skies",
        artist: "Luna Wave",
        image:
          "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800&q=80",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
        liked: false,
      },
      {
        id: 32,
        title: "Moonlit Air",
        artist: "Luna Wave",
        image:
          "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800&q=80",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
        liked: true,
      },
    ],
  },
  4: {
    id: 4,
    name: "Nova Beats",
    genre: "Hip Hop",
    bio: "Nova Beats brings sharp rhythm, street energy, and smooth hooks.",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=80",
    songs: [
      {
        id: 41,
        title: "Lost in Sound",
        artist: "Nova Beats",
        image:
          "https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=800&q=80",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3",
        liked: false,
      },
      {
        id: 42,
        title: "City Fire",
        artist: "Nova Beats",
        image:
          "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=800&q=80",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3",
        liked: false,
      },
    ],
  },
};

const ArtistPage = () => {
  const { id } = useParams();
  const artist = artistData[id];

  if (!artist) {
    return (
      <MainLayout>
        <div className="text-white text-2xl font-semibold">Artist not found</div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="space-y-8">
        <div className="bg-[#121826] rounded-3xl overflow-hidden">
          <img
            src={artist.image}
            alt={artist.name}
            className="w-full h-64 object-cover"
          />

          <div className="p-6">
            <h1 className="text-3xl font-bold">{artist.name}</h1>
            <p className="text-blue-400 mt-2">{artist.genre}</p>
            <p className="text-gray-400 mt-4 max-w-3xl">{artist.bio}</p>
          </div>
        </div>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Songs</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {artist.songs.map((song) => (
              <SongCard key={song.id} song={song} songList={artist.songs} />
            ))}
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export default ArtistPage;