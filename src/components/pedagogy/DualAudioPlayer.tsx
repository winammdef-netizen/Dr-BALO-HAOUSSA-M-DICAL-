import React, { useEffect, useRef, useState } from 'react';
import { Download, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import type { AudioSpeed, DualAudioSlot } from '../../types/models';

interface DualAudioPlayerProps {
  audio: DualAudioSlot;
  label?: string;
  compact?: boolean;
}

const SPEED_RATE: Record<AudioSpeed, number> = {
  lente: 0.75,
  normale: 1.0,
  rapide: 1.25,
};

export const DualAudioPlayer: React.FC<DualAudioPlayerProps> = ({
  audio,
  label = 'Prononciation native (haoussa nigérien)',
  compact = false,
}) => {
  const { settings, isAdmin } = useAuth();
  const [voice, setVoice] = useState<'male' | 'female'>('male');
  const [speed, setSpeed] = useState<AudioSpeed>(settings?.audioSpeed ?? 'normale');
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (settings?.audioSpeed) {
      setSpeed(settings.audioSpeed);
    }
  }, [settings?.audioSpeed]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = SPEED_RATE[speed];
    }
  }, [speed]);

  const activeUrl = voice === 'male' ? audio.maleUrl : audio.femaleUrl;
  const canDownload = Boolean(activeUrl && (audio.allowDownload || isAdmin));

  const handleTogglePlay = async () => {
    if (!activeUrl || !audioRef.current) return;
    setAudioError(null);
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }
    try {
      audioRef.current.playbackRate = SPEED_RATE[speed];
      await audioRef.current.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setAudioError('Lecture impossible pour le moment. Vérifiez votre connexion.');
    }
  };

  const handleReplay = async () => {
    if (!activeUrl || !audioRef.current) return;
    setAudioError(null);
    audioRef.current.currentTime = 0;
    audioRef.current.playbackRate = SPEED_RATE[speed];
    try {
      await audioRef.current.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setAudioError('Lecture impossible pour le moment.');
    }
  };

  const handleSwitchVoice = (next: 'male' | 'female') => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    setAudioError(null);
    setVoice(next);
  };

  if (compact) {
    return (
      <div className="inline-flex items-center gap-1.5 flex-wrap">
        <div
          className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden bg-white dark:bg-slate-900"
          role="group"
          aria-label="Sélection de voix native"
        >
          <button
            type="button"
            onClick={() => handleSwitchVoice('male')}
            className={`px-2 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
              voice === 'male'
                ? 'bg-[#0B2559] text-white'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
            title="Voix masculine native"
          >
            H
          </button>
          <button
            type="button"
            onClick={() => handleSwitchVoice('female')}
            className={`px-2 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
              voice === 'female'
                ? 'bg-[#0B2559] text-white'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
            title="Voix féminine native"
          >
            F
          </button>
        </div>

        {activeUrl ? (
          <>
            <audio
              ref={audioRef}
              src={activeUrl}
              onEnded={() => setIsPlaying(false)}
              preload="none"
            />
            <button
              type="button"
              onClick={() => void handleTogglePlay()}
              aria-label={isPlaying ? 'Mettre en pause' : 'Écouter la prononciation'}
              className="h-9 w-9 rounded-full bg-[#F97316] text-white flex items-center justify-center hover:bg-[#EA580C] transition-colors cursor-pointer shrink-0"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
            </button>
            <button
              type="button"
              onClick={() => void handleReplay()}
              aria-label="Réécouter"
              className="h-8 w-8 rounded-full border border-slate-200 dark:border-slate-700 text-[#0B2559] dark:text-sky-300 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </>
        ) : (
          <span
            title={`Audio natif ${voice === 'male' ? 'masculin' : 'féminin'} en attente d’import dans Firebase Storage`}
            className="inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-2.5 py-1 text-[11px] font-medium"
          >
            <VolumeX className="h-3.5 w-3.5 shrink-0" />
            Audio à venir
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-[#0B1730] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold text-[#0B2559] dark:text-white">
          <Volume2 className="h-4 w-4 text-[#F97316]" />
          <span>{label}</span>
        </div>

        {/* Sélecteur voix masculine / féminine */}
        <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-0.5">
          <button
            type="button"
            onClick={() => handleSwitchVoice('male')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              voice === 'male'
                ? 'bg-[#0B2559] text-white'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            Voix masculine
          </button>
          <button
            type="button"
            onClick={() => handleSwitchVoice('female')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              voice === 'female'
                ? 'bg-[#0B2559] text-white'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            Voix féminine
          </button>
        </div>
      </div>

      {activeUrl ? (
        <div className="flex flex-wrap items-center gap-3">
          <audio
            ref={audioRef}
            src={activeUrl}
            onEnded={() => setIsPlaying(false)}
            preload="none"
          />
          <button
            type="button"
            onClick={() => void handleTogglePlay()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F97316] text-white text-xs font-bold hover:bg-[#EA580C] transition-colors cursor-pointer"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {isPlaying ? 'Pause' : 'Écouter'}
          </button>
          <button
            type="button"
            onClick={() => void handleReplay()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-[#0B2559] dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Réécouter
          </button>

          <div className="flex items-center gap-1 ml-auto">
            {(['lente', 'normale', 'rapide'] as AudioSpeed[]).map((sp) => (
              <button
                key={sp}
                type="button"
                onClick={() => setSpeed(sp)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                  speed === sp
                    ? 'bg-[#0B2559]/10 text-[#0B2559] dark:bg-sky-900/40 dark:text-sky-200'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {sp === 'lente' ? '0.75×' : sp === 'normale' ? '1×' : '1.25×'}
              </button>
            ))}
          </div>

          {canDownload && (
            <a
              href={activeUrl}
              download
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-[#0B2559] dark:text-sky-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <Download className="h-3.5 w-3.5" />
              Télécharger
            </a>
          )}
        </div>
      ) : (
        <div className="flex items-center gap-2.5 rounded-xl bg-white dark:bg-slate-900/60 border border-dashed border-slate-300 dark:border-slate-700 px-3.5 py-2.5 text-xs text-slate-600 dark:text-slate-300">
          <VolumeX className="h-4 w-4 text-slate-400 shrink-0" />
          <span>
            Enregistrement natif ({voice === 'male' ? 'voix masculine' : 'voix féminine'}) non
            encore importé dans Firebase Storage. Aucune voix synthétique artificielle n’est
            utilisée à la place d’un locuteur natif nigérien.
          </span>
        </div>
      )}

      {audioError && <p className="text-xs font-medium text-red-600 dark:text-red-400">{audioError}</p>}
    </div>
  );
};
