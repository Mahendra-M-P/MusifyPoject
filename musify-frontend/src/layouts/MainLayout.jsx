import Sidebar from "../components/Sidebar";
import Player from "../components/Player";

const MainLayout = ({ children }) => {
  return (
    <div className="flex h-screen bg-[#0b0f1a] text-white">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex-1 overflow-y-auto p-6">
          {children}
        </div>

        <Player />
      </div>
    </div>
  );
};

export default MainLayout;