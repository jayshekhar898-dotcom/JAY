import { useState, useEffect, useRef } from "react";
import { Volume2, VolumeX } from "lucide-react";

const AudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // A soft ambient background music track (public domain/free)
    audioRef.current = new Audio("https://cdn.pixabay.com/download/audio/2022/04/27/audio_67b48169d2.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3; // Soft volume

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch((e) => console.error("Audio playback failed:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={togglePlay}
        className="w-12 h-12 rounded-full bg-tertiary border-2 border-accent flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform"
        title={isPlaying ? "Pause Music" : "Play Music"}
      >
        {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
      </button>
    </div>
  );
};

export default AudioPlayer;
