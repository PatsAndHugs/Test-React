import "./App.css";
import NavBar from "./components/NavBar";
import ProfileBar from "./components/ProfileBar";
import ProjectBar from "./components/ProjectsBar";
import VideoBackground from "./components/VideoBg";
import myVideo from "/AqutanKawaii.mp4";

function App() {
  return (
    <>
      <div className="absolute w-full h-full">
        <VideoBackground videoSource={myVideo} />
      </div>
      <div className="relative z-1 top-0">
        <NavBar />
        <ProfileBar />
        <ProjectBar />
      </div>
    </>
  );
}

export default App;
