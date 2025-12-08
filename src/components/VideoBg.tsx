import type React from "react";
import { useEffect, useState, useRef } from "react";

interface VideoBackgroundProps {
  videoSource: string;
  startTime?: number;
  pauseTime?: number;
}

const VideoBackground: React.FC<VideoBackgroundProps> = ({
  videoSource,
  startTime,
  pauseTime,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const videoElement = videoRef.current;

    if (videoElement) {
      //Set initial time if startTime is provided
      if (startTime !== undefined) {
        videoElement.currentTime = startTime;
      }

      //Handle item updates for pausing at a specific time
      const handleTimeUpdate = () => {
        if (pauseTime !== undefined && videoElement.currentTime >= pauseTime) {
          videoElement.pause();
          setIsPlaying(false);
        }
      };

      videoElement.addEventListener("timeupdate", handleTimeUpdate);

      //Clean up event listener on component unmount
      return () => {
        videoElement.removeEventListener("timeupdate", handleTimeUpdate);
      };
    }
  }, [startTime, pauseTime]); //Re-run effect if starttime or pausetime changes

  const togglePlayPause = () => {
    const videoElement = videoRef.current;
    if (videoElement) {
      if (isPlaying) videoElement.pause();
      else videoElement.play();

      setIsPlaying(isPlaying);
    }
  };
  return (
    <div className="video-background-container relative w-full h-screen overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        ref={videoRef}
        src={videoSource}
        className="video-element absolute top-0 left-0 w-full h-full object-cover -z-1"
      >
        Your browserdoes not support the video tag.
      </video>
      <div className="content-overlay relative z-1">Foreground Content</div>
    </div>
  );
};

export default VideoBackground;
