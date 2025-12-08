import type React from "react";

interface VideoBackgroundProps {
  videoSource: string;
}

const VideoBackground: React.FC<VideoBackgroundProps> = ({ videoSource }) => {
  return (
    <div className="video-background-container relative w-full h-screen overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="video-element absolute top-0 left-0 w-full h-full object-cover -z-1"
      >
        <source src={videoSource} type="video/mp4" />
        Your browserdoes not support the video tag.
      </video>
      <div className="content-overlay relative z-1">Foreground Content</div>
    </div>
  );
};

export default VideoBackground;
