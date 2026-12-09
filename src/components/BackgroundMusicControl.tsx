import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';

const BGM_SRC = '/assets/aistudio/Zavyre_-_Don_t_Let_Go__Karaoke__92df653d.mp3';
const BGM_PREF_KEY = 'mpi_smpn10_jember_bgm_pref_v1';

export const BackgroundMusicControl: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(BGM_PREF_KEY);
      if (saved) {
        return Boolean(JSON.parse(saved).paused);
      }
    } catch {
      // ignore storage errors
    }
    return false;
  });
  const [volume, setVolume] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(BGM_PREF_KEY);
      if (saved) {
        const v = Number(JSON.parse(saved).volume);
        if (!Number.isNaN(v) && v >= 0 && v <= 1) return v;
      }
    } catch {
      // ignore storage errors
    }
    return 0.35;
  });

  useEffect(() => {
    try {
      localStorage.setItem(BGM_PREF_KEY, JSON.stringify({ paused: userPaused, volume }));
    } catch {
      // ignore storage errors
    }
  }, [userPaused, volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || userPaused) return;

    let unlocked = false;

    const tryPlay = async () => {
      if (!audioRef.current || userPaused) return;
      try {
        await audioRef.current.play();
        setIsPlaying(true);
        unlocked = true;
      } catch {
        // Browser blocked autoplay before user gesture; wait for first interaction
      }
    };

    tryPlay();

    const handleFirstGesture = () => {
      if (!unlocked && !userPaused) {
        tryPlay();
      }
    };

    window.addEventListener('pointerdown', handleFirstGesture, { once: true });
    window.addEventListener('keydown', handleFirstGesture, { once: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, [userPaused]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      setUserPaused(true);
    } else {
      setUserPaused(false);
      try {
        audio.volume = volume;
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  return (
    <div className="inline-flex items-center gap-2.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5">
      <audio
        ref={audioRef}
        src={BGM_SRC}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? 'Jeda musik latar' : 'Putar musik latar'}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 whitespace-nowrap shrink-0"
      >
        {isPlaying ? (
          <>
            <Pause className="h-3.5 w-3.5 text-teal-700" />
            <span>Musik Aktif</span>
          </>
        ) : (
          <>
            <Play className="h-3.5 w-3.5 text-slate-600" />
            <span>Putar Musik</span>
          </>
        )}
      </button>

      <span className="h-4 w-px bg-slate-200" aria-hidden="true" />

      <div className="flex items-center gap-1.5">
        {volume === 0 || !isPlaying ? (
          <VolumeX className="h-3.5 w-3.5 text-slate-500 shrink-0" aria-hidden="true" />
        ) : (
          <Volume2 className="h-3.5 w-3.5 text-teal-700 shrink-0" aria-hidden="true" />
        )}
        <label htmlFor="bgm-volume" className="sr-only">
          Volume Musik Latar
        </label>
        <input
          id="bgm-volume"
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          className="w-16 sm:w-20 accent-teal-700 cursor-pointer"
        />
        <span className="w-8 text-right font-mono text-xs tabular-nums text-slate-500">
          {Math.round(volume * 100)}%
        </span>
      </div>
    </div>
  );
};
