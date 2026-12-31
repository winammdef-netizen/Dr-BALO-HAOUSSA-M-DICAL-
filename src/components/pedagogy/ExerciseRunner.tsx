import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Link2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { ExerciseItem } from '../../types/models';
import { DualAudioPlayer } from './DualAudioPlayer';
import { ValidationBadge } from './ValidationBadge';

interface ExerciseRunnerProps {
  exercise: ExerciseItem;
  index: number;
  alreadyDone?: boolean;
  onAttempt: (isCorrect: boolean, submittedAnswer: string) => void;
}

const EXERCISE_TYPE_LABELS: Record<ExerciseItem['type'], string> = {
  qcm: 'QCM',
  association: 'Association',
  completion: 'Complétion',
  traduction: 'Traduction',
  reconnaissance: 'Reconnaissance',
  comprehension_dialogue: 'Compréhension de dialogue',
  ecoute_audio: 'Écoute audio',
  ordre_conversation: 'Ordre de conversation',
  vocabulaire_approprie: 'Vocabulaire approprié',
};

function normalizeAnswer(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[.,!?;:’'"`()]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function deterministicShuffle<T>(arr: T[], seed: string): T[] {
  const copy = [...arr];
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 100000;
  }
  for (let i = copy.length - 1; i > 0; i -= 1) {
    hash = (hash * 17 + 7) % 100000;
    const j = hash % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  // Évite l'ordre identique si au moins 2 éléments
  if (copy.length >= 2 && copy.every((item, idx) => item === arr[idx])) {
    [copy[0], copy[1]] = [copy[1], copy[0]];
  }
  return copy;
}

export const ExerciseRunner: React.FC<ExerciseRunnerProps> = ({
  exercise,
  index,
  alreadyDone = false,
  onAttempt,
}) => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [textInput, setTextInput] = useState('');
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message: string } | null>(null);

  // État association
  const pairs = exercise.pairs ?? [];
  const shuffledRight = useMemo(
    () => deterministicShuffle(pairs.map((p) => p.right), exercise.id),
    [exercise.id, pairs],
  );
  const [activeLeft, setActiveLeft] = useState<number | null>(null);
  const [matches, setMatches] = useState<Record<number, string>>({});

  // État ordre conversation
  const targetOrder = exercise.orderedItems ?? [];
  const initialOrder = useMemo(
    () => deterministicShuffle(targetOrder, `${exercise.id}-ord`),
    [exercise.id, targetOrder],
  );
  const [currentOrder, setCurrentOrder] = useState<string[]>(initialOrder);

  const isChoiceType =
    exercise.type === 'qcm' ||
    exercise.type === 'reconnaissance' ||
    exercise.type === 'comprehension_dialogue' ||
    exercise.type === 'ecoute_audio' ||
    exercise.type === 'vocabulaire_approprie';

  const isTextType = exercise.type === 'completion' || exercise.type === 'traduction';

  const handleSubmitChoice = () => {
    if (selectedOption === null) return;
    const correctIdx = typeof exercise.correctAnswer === 'number' ? exercise.correctAnswer : 0;
    const isCorrect = selectedOption === correctIdx;
    const chosenLabel = exercise.options?.[selectedOption] ?? String(selectedOption);
    setFeedback({
      isCorrect,
      message: isCorrect
        ? `Bravo ! ${exercise.explanation}`
        : `Pas tout à fait. La bonne réponse est : « ${exercise.options?.[correctIdx] ?? ''} ». ${exercise.explanation}`,
    });
    onAttempt(isCorrect, chosenLabel);
  };

  const handleSubmitText = () => {
    const cleaned = normalizeAnswer(textInput);
    if (!cleaned) return;
    const accepted = (exercise.acceptedAnswers ?? []).map(normalizeAnswer);
    const isCorrect = accepted.includes(cleaned);
    setFeedback({
      isCorrect,
      message: isCorrect
        ? `Excellente réponse ! ${exercise.explanation}`
        : `Réponse attendue : « ${(exercise.acceptedAnswers ?? [])[0] ?? ''} ». ${exercise.explanation}`,
    });
    onAttempt(isCorrect, textInput.trim());
  };

  const handleSelectRight = (rightVal: string) => {
    if (activeLeft === null) return;
    setMatches((prev) => ({ ...prev, [activeLeft]: rightVal }));
    setActiveLeft(null);
  };

  const handleSubmitAssociation = () => {
    if (Object.keys(matches).length < pairs.length) return;
    const allCorrect = pairs.every((p, idx) => matches[idx] === p.right);
    const summary = pairs.map((p, idx) => `${p.left}=${matches[idx] ?? '?'}`).join('; ');
    setFeedback({
      isCorrect: allCorrect,
      message: allCorrect
        ? `Parfait ! Toutes les associations sont exactes. ${exercise.explanation}`
        : `Certaines associations sont inversées. Repères corrects : ${pairs
            .map((p) => `${p.left} → ${p.right}`)
            .join(' · ')}. ${exercise.explanation}`,
    });
    onAttempt(allCorrect, summary);
  };

  const moveItem = (idx: number, dir: -1 | 1) => {
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= currentOrder.length) return;
    const copy = [...currentOrder];
    [copy[idx], copy[nextIdx]] = [copy[nextIdx], copy[idx]];
    setCurrentOrder(copy);
  };

  const handleSubmitOrder = () => {
    const isCorrect = currentOrder.every((val, idx) => val === targetOrder[idx]);
    setFeedback({
      isCorrect,
      message: isCorrect
        ? `Ordre parfait ! ${exercise.explanation}`
        : `L’enchaînement logique était : ${targetOrder.map((t, i) => `${i + 1}. ${t}`).join(' → ')}. ${exercise.explanation}`,
    });
    onAttempt(isCorrect, currentOrder.join(' | '));
  };

  const handleReset = () => {
    setSelectedOption(null);
    setTextInput('');
    setMatches({});
    setActiveLeft(null);
    setCurrentOrder(initialOrder);
    setFeedback(null);
  };

  return (
    <article className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E3A] p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="h-7 w-7 rounded-full bg-[#0B2559] text-white text-xs font-bold flex items-center justify-center tabular-nums">
            {index + 1}
          </span>
          <span className="text-xs font-bold uppercase tracking-wide text-[#F97316]">
            {EXERCISE_TYPE_LABELS[exercise.type]}
          </span>
          {alreadyDone && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Tenté
            </span>
          )}
        </div>
        <ValidationBadge validation={exercise.validation} compact />
      </div>

      <div className="space-y-1">
        <h3 className="text-base font-bold text-[#0B2559] dark:text-white leading-snug">
          {exercise.prompt}
        </h3>
        <p className="text-xs text-slate-600 dark:text-slate-300">{exercise.instruction}</p>
      </div>

      {exercise.dialogueContext && exercise.dialogueContext.length > 0 && (
        <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 p-4 space-y-2">
          {exercise.dialogueContext.map((line, i) => (
            <p key={i} className="text-sm text-slate-700 dark:text-slate-200">
              <strong className="text-[#0B2559] dark:text-sky-300">{line.speaker} :</strong>{' '}
              {line.text}
            </p>
          ))}
        </div>
      )}

      {exercise.type === 'ecoute_audio' && (
        <DualAudioPlayer
          audio={exercise.audio ?? { maleUrl: null, femaleUrl: null, allowDownload: false }}
          label="Écoutez la phrase haoussa avant de répondre"
        />
      )}

      {/* Types à choix multiples */}
      {isChoiceType && (
        <div className="space-y-2.5">
          {(exercise.options ?? []).map((opt, idx) => {
            const selected = selectedOption === idx;
            return (
              <button
                key={idx}
                type="button"
                disabled={Boolean(feedback)}
                onClick={() => setSelectedOption(idx)}
                className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all cursor-pointer disabled:cursor-default ${
                  selected
                    ? 'border-[#F97316] bg-[#F97316]/10 text-[#0B2559] dark:text-white'
                    : 'border-slate-200 dark:border-slate-700 hover:border-[#0B2559]/40 dark:hover:border-slate-500 text-slate-700 dark:text-slate-200'
                }`}
              >
                {opt}
              </button>
            );
          })}
          {!feedback && (
            <button
              type="button"
              disabled={selectedOption === null}
              onClick={handleSubmitChoice}
              className="mt-2 px-5 py-2.5 rounded-xl bg-[#0B2559] text-white text-sm font-bold hover:bg-[#103275] disabled:opacity-40 transition-colors cursor-pointer"
            >
              Valider ma réponse
            </button>
          )}
        </div>
      )}

      {/* Types saisie libre : complétion / traduction */}
      {isTextType && (
        <div className="space-y-3">
          <input
            type="text"
            value={textInput}
            disabled={Boolean(feedback)}
            onChange={(e) => setTextInput(e.target.value)}
            placeholder="Saisissez votre réponse en haoussa nigérien..."
            className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#F97316]/50"
          />
          {!feedback && (
            <button
              type="button"
              disabled={!textInput.trim()}
              onClick={handleSubmitText}
              className="px-5 py-2.5 rounded-xl bg-[#0B2559] text-white text-sm font-bold hover:bg-[#103275] disabled:opacity-40 transition-colors cursor-pointer"
            >
              Vérifier
            </button>
          )}
        </div>
      )}

      {/* Association */}
      {exercise.type === 'association' && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Français</p>
              {pairs.map((p, idx) => {
                const matched = matches[idx];
                const active = activeLeft === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={Boolean(feedback)}
                    onClick={() => setActiveLeft(idx)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                      active
                        ? 'border-[#F97316] bg-[#F97316]/10 text-[#0B2559] dark:text-white'
                        : matched
                          ? 'border-sky-300 dark:border-sky-800 bg-sky-50/70 dark:bg-sky-950/30 text-[#0B2559] dark:text-sky-200'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span>{p.left}</span>
                      {matched && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0B2559] dark:text-sky-300">
                          <Link2 className="h-3 w-3" />
                          {matched}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                Haoussa nigérien
              </p>
              {shuffledRight.map((rightVal, rIdx) => {
                const used = Object.values(matches).includes(rightVal);
                return (
                  <button
                    key={rIdx}
                    type="button"
                    disabled={Boolean(feedback) || activeLeft === null}
                    onClick={() => handleSelectRight(rightVal)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-all cursor-pointer disabled:cursor-default ${
                      used
                        ? 'border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800/50 text-slate-500'
                        : activeLeft !== null
                          ? 'border-[#0B2559]/40 hover:border-[#F97316] bg-white dark:bg-slate-900 text-[#0B2559] dark:text-white'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {rightVal}
                  </button>
                );
              })}
            </div>
          </div>
          {!feedback && (
            <button
              type="button"
              disabled={Object.keys(matches).length < pairs.length}
              onClick={handleSubmitAssociation}
              className="px-5 py-2.5 rounded-xl bg-[#0B2559] text-white text-sm font-bold hover:bg-[#103275] disabled:opacity-40 transition-colors cursor-pointer"
            >
              Valider les associations
            </button>
          )}
        </div>
      )}

      {/* Remettre dans l'ordre */}
      {exercise.type === 'ordre_conversation' && (
        <div className="space-y-2.5">
          {currentOrder.map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/60 px-3.5 py-2.5"
            >
              <span className="text-xs sm:text-sm text-slate-800 dark:text-slate-100 flex-1">
                <strong className="text-[#0B2559] dark:text-sky-300 mr-2 tabular-nums">
                  {idx + 1}.
                </strong>
                {item}
              </span>
              {!feedback && (
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveItem(idx, -1)}
                    aria-label="Monter"
                    className="h-8 w-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === currentOrder.length - 1}
                    onClick={() => moveItem(idx, 1)}
                    aria-label="Descendre"
                    className="h-8 w-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          ))}
          {!feedback && (
            <button
              type="button"
              onClick={handleSubmitOrder}
              className="mt-1 px-5 py-2.5 rounded-xl bg-[#0B2559] text-white text-sm font-bold hover:bg-[#103275] transition-colors cursor-pointer"
            >
              Valider l’ordre
            </button>
          )}
        </div>
      )}

      {/* Retour pédagogique */}
      {feedback && (
        <div
          className={`rounded-xl border p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3 ${
            feedback.isCorrect
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
              : 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-200'
          }`}
        >
          <div className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed">
            {feedback.isCorrect ? (
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
            ) : (
              <XCircle className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
            )}
            <p>{feedback.message}</p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs font-bold underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Réessayer
          </button>
        </div>
      )}
    </article>
  );
};
