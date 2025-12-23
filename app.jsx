const { useEffect, useRef, useState } = React;

function VideoPlayer() {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(1);
  const [rate, setRate] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onLoaded = () => setDuration(v.duration || 0);
    const onUpdate = () => setCurrentTime(v.currentTime || 0);
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    v.addEventListener('loadedmetadata', onLoaded);
    v.addEventListener('timeupdate', onUpdate);
    v.addEventListener('play', onPlay);
    v.addEventListener('pause', onPause);
    v.volume = volume;
    v.playbackRate = rate;
    return () => {
      v.removeEventListener('loadedmetadata', onLoaded);
      v.removeEventListener('timeupdate', onUpdate);
      v.removeEventListener('play', onPlay);
      v.removeEventListener('pause', onPause);
    };
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.volume = volume;
  }, [volume]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.playbackRate = rate;
  }, [rate]);

  const playVideo = () => { videoRef.current && videoRef.current.play(); };
  const pauseVideo = () => { videoRef.current && videoRef.current.pause(); };
  const stopVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    v.currentTime = 0;
  };
  const seekBy = (s) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = Math.min(Math.max(v.currentTime + s, 0), v.duration || 0);
  };
  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };
  const handleVolume = (e) => setVolume(parseFloat(e.target.value));
  const handleRate = (e) => setRate(parseFloat(e.target.value));
  const handleProgress = (e) => {
    const v = videoRef.current;
    if (!v) return;
    const t = parseFloat(e.target.value);
    v.currentTime = t;
    setCurrentTime(t);
  };
  const toggleFullscreen = async () => {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else {
      await el.requestFullscreen();
    }
  };
  const togglePiP = async () => {
    try {
      const v = videoRef.current;
      if (!v) return;
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
      } else {
        await v.requestPictureInPicture();
      }
    } catch {}
  };

  const fmt = (s) => {
    const t = Math.floor(s || 0);
    const m = String(Math.floor(t / 60)).padStart(2, '0');
    const ss = String(t % 60).padStart(2, '0');
    return `${m}:${ss}`;
  };

  return (
    <div className="player" ref={containerRef}>
      <div className="video-area">
        <video
          ref={videoRef}
          src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
          playsInline
        />
      </div>
      <div className="controls">
        <div className="controls-row">
          <button className="btn primary" onClick={playVideo}>Play</button>
          <button className="btn" onClick={pauseVideo}>Pause</button>
          <button className="btn" onClick={stopVideo}>Stop</button>
          <button className="btn" onClick={() => seekBy(-10)}>⏪ 10s</button>
          <button className="btn" onClick={() => seekBy(10)}>⏩ 10s</button>
          <button className="btn" onClick={toggleMute}>{isMuted ? 'Unmute' : 'Mute'}</button>
          <button className="btn" onClick={toggleFullscreen}>Fullscreen</button>
          <button className="btn" onClick={togglePiP}>PiP</button>
        </div>
        <div className="controls-row">
          <div className="time">
            <span>{fmt(currentTime)}</span>
            <span> / </span>
            <span>{fmt(duration)}</span>
          </div>
          <input
            className="progress"
            type="range"
            min="0"
            max={duration || 0}
            step="0.1"
            value={currentTime}
            onChange={handleProgress}
          />
        </div>
        <div className="controls-row">
          <div className="volume">
            <span>Volume</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={handleVolume}
            />
          </div>
          <div className="speed">
            <span>Speed</span>
            <select value={rate} onChange={handleRate}>
              <option value="0.5">0.5×</option>
              <option value="0.75">0.75×</option>
              <option value="1">1×</option>
              <option value="1.5">1.5×</option>
              <option value="2">2×</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="page">
      <div className="container">
        <h1>Video Player</h1>
        
        <VideoPlayer />
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

