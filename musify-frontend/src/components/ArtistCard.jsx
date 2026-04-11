
import { useNavigate } from "react-router-dom";

const ArtistCard = ({ artist }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/user/artist/${artist.id}`);
  };

  return (
    <div
      onClick={handleClick}
      className="bg-[#121826] rounded-2xl p-4 hover:bg-[#182133] transition duration-300 shadow-md cursor-pointer"
    >
      <img
        src={artist.image}
        alt={artist.name}
        className="w-full h-44 object-cover rounded-xl mb-4"
      />

      <h3 className="text-lg font-semibold text-white">{artist.name}</h3>
      <p className="text-sm text-gray-400 mt-1">{artist.genre}</p>
    </div>
  );
};

export default ArtistCard;