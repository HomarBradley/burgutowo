import { useState, useRef, useEffect } from "react";
import { Link } from "wouter";

export default function Zeus() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | undefined>(undefined);

  const handlePlay = async () => {
    if (audioRef.current && !playing) {
      try {
        await audioRef.current.play();
        setPlaying(true);
      } catch (error) {
        console.error("Audio playback failed:", error);
      }
    }
  };

  useEffect(() => {
    if (!playing || !audioRef.current || !canvasRef.current) return;

    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const source = audioContext.createMediaElementSource(audioRef.current);
    const analyser = audioContext.createAnalyser();
    
    source.connect(analyser);
    analyser.connect(audioContext.destination);
    analyser.fftSize = 256;
    
    const dataArray = new Uint8Array(analyser.frequencyBinCount);

    const animate = () => {
      analyser.getByteFrequencyData(dataArray);
      const sum = Array.from(dataArray).reduce((a, b) => a + b, 0);
      const avg = sum / dataArray.length;

      // Apply glow effect to cards
      document.querySelectorAll('.rank-card, .link-card, .avatar-img').forEach((el) => {
        (el as HTMLElement).style.boxShadow = `0 0 ${10 + avg / 20}px rgba(159, 83, 255, 0.4)`;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [playing]);

  const ranks = [
    { org: "San Andreas National Guard", leader: "Adrian Pasieka", rank: 3 },
    { org: "Los Santos Police Department", leader: "Natalia VarAttre", rank: 8 },
    { org: "Los Santos Police Department", leader: "Erwin Other", rank: 17 },
    { org: "Government", leader: "Piotrek LaValette", rank: 11 },
    { org: "Federal Investigation Bureau", leader: "Ernest VarEmreis", rank: 16 },
    { org: "Weazel News", leader: "Puzon Hater", rank: 4 },
    { org: "Emergency Medical Services", leader: "Silvano Santos", rank: 1 },
    { org: "Los Santos County Sheriff Department", leader: "Ivan Hater", rank: 19 },
    { org: "Federal Investigation Bureau", leader: "Kamil Vartexik", rank: 16 },
    { org: "Weazel News", leader: "Vincent Bundy", rank: 5 },
  ];

  const socialLinks = [
    { name: "Discord", icon: "https://img.icons8.com/ios-glyphs/60/ffffff/discord-logo.png", url: "https://discord.com" },
    { name: "Roblox", icon: "https://img.icons8.com/ios-glyphs/60/ffffff/roblox.png", url: "https://roblox.com" },
    { name: "Steam", icon: "https://img.icons8.com/ios-glyphs/60/ffffff/steam.png", url: "https://store.steampowered.com" },
    { name: "Epic Games", icon: "https://img.icons8.com/color/96/000000/epic-games.png", url: "https://www.epicgames.com" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-foreground flex items-center justify-center p-4 overflow-hidden">
      <div className="absolute top-4 left-4">
        <Link href="/">
          <button className="glass px-4 py-2 rounded-lg text-sm hover:bg-white/10 transition-colors">
            ← Powrót
          </button>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 w-full max-w-6xl">
        {/* Left Column - Avatar Section */}
        <div className="text-center flex flex-col items-center">
          <img 
            src="/zeus.png" 
            alt="Zeus Avatar" 
            className="avatar-img w-48 h-48 rounded-3xl border-2 border-[#9f53ff] mb-6 transition-all"
          />
          <h1 className="text-6xl font-bold mb-2" style={{
            background: 'linear-gradient(90deg, #9f53ff, #c387ff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 0 10px #9f53ff, 0 0 20px #c387ff'
          }}>
            ZEUS
          </h1>
          <p className="text-muted-foreground mb-6">@urfavpolityk</p>

          {/* Social Links */}
          <div className="flex flex-wrap gap-5 justify-center mb-6">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link-card glass rounded-2xl p-4 w-28 flex flex-col items-center transition-all hover:-translate-y-1"
              >
                <img src={link.icon} alt={link.name} className="w-10 h-10 mb-2" />
                <span className="text-sm font-semibold">{link.name}</span>
              </a>
            ))}
          </div>

          {/* Play Button */}
          {!playing && (
            <button
              onClick={handlePlay}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-[#9f53ff] to-[#c387ff] font-semibold hover:-translate-y-1 hover:shadow-lg hover:shadow-purple-500/30 transition-all"
            >
              PLAY
            </button>
          )}
          {playing && (
            <div className="text-[#9f53ff] font-semibold mt-4">
              Natalia Nykiel – Spokój
            </div>
          )}
        </div>

        {/* Right Column - Ranks Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {ranks.map((rank, index) => (
            <div
              key={index}
              className="rank-card glass rounded-2xl p-5 text-center transition-all hover:-translate-y-1"
            >
              <h4 className="text-[#9f53ff] font-semibold mb-2">{rank.org}</h4>
              <p className="text-muted-foreground text-sm mb-1">Lider: {rank.leader}</p>
              <p className="text-muted-foreground text-sm">Ranga: {rank.rank}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Hidden Audio Element */}
      <audio ref={audioRef} src="/muzyka.mp3" loop />
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
