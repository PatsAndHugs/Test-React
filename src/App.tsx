import "./App.css";
import NavBar from "./components/NavBar";
import ProfileBar from "./components/ProfileBar";
import ProjectBar from "./components/ProjectsBar";
import VideoBackground from "./components/VideoBg";
import myVideo from "/AqutanKawaii.mp4";

const App: React.FC = () => {
  return (
    <>
      <div className="absolute w-full h-full">
        <VideoBackground videoSource={myVideo} startTime={10} pauseTime={10} />
      </div>
      <div className="relative z-1 top-0">
        <NavBar />
        <ProfileBar />
        <ProjectBar />
      </div>
    </>
  );
};

export default App;
