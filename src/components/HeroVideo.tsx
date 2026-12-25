import { useEffect, useRef, useState } from "react";

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Browsers may block autoplay; the poster and play button remain.
    videoRef.current?.play().catch(() => { });
  }, []);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => { });
    else video.pause();
  }

  return (
    <div className="hero-video">
      <video
        ref={videoRef}
        src="/video/kasoa-montage.mp4"
        poster="/video/kasoa-montage-poster.jpg"
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Przykładowe produkty prezentowane na platformie Kasoa.pl"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button type="button" onClick={toggle} style={{ display: 'none' }}>
        {playing ? "Zatrzymaj" : "Odtwórz"}
      </button>
    </div>
  );
}
