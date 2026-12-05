import React, { useEffect, useState } from 'react';
import { Play, Pause, SkipForward, RotateCcw, Wind, HeartPulse } from 'lucide-react';

type TheoryKey = 'james-lange' | 'cannon-bard' | 'schachter-singer' | 'zajonc-ledoux' | 'lazarus';

const THEORY_DATA: Record<
  TheoryKey,
  {
    name: string;
    subtitle: string;
    steps: { title: string; detail: string }[];
  }
> = {
  'james-lange': {
    name: 'James-Lange',
    subtitle: 'Bodily Response First -> Felt Emotion',
    steps: [
      { title: '1. Threat Stimulus', detail: 'Sudden loud bang in an unlit hallway hits sensory receptors.' },
      { title: '2. Physiological Arousal First', detail: 'Heart accelerates and muscles tense BEFORE conscious sadness/fear appears.' },
      { title: '3. Awareness -> Emotion', detail: 'Observing your pounding pulse and trembling hands produces conscious Fear.' }
    ]
  },
  'cannon-bard': {
    name: 'Cannon-Bard',
    subtitle: 'Simultaneous Arousal & Conscious Emotion',
    steps: [
      { title: '1. Threat Stimulus', detail: 'Signal relays from sensory thalamus simultaneously down two parallel tracks.' },
      { title: '2. Parallel Autonomic + Felt Emotion', detail: 'Pounding heart AND conscious Fear fire at the exact same moment—neither causes the other.' },
      { title: '3. Coordinated Output', detail: 'Body readiness and subjective emotion arrive together instantly.' }
    ]
  },
  'schachter-singer': {
    name: 'Schachter-Singer (Two-Factor)',
    subtitle: 'General Arousal + Cognitive Context Label',
    steps: [
      { title: '1. Stimulus & Nonspecific Arousal', detail: 'Factor 1: Sympathetic arousal rises (fast heartbeat, sweaty palms)—ambiguous on its own.' },
      { title: '2. Context Appraisal Label', detail: 'Factor 2: Brain checks environment ("dark alley" vs. "surprise party") and assigns a cognitive label.' },
      { title: '3. Specific Labeled Emotion', detail: 'Same physical arousal yields Fear in an alley OR Joy at a party depending on the label.' }
    ]
  },
  'zajonc-ledoux': {
    name: 'Zajonc & LeDoux (Slide 11)',
    subtitle: 'Instant Pre-Cognitive Shortcut ("Low Road")',
    steps: [
      { title: '1. Sudden Ambiguous Stimulus', detail: 'Loud snap echoes inside a dark forest before your cortex identifies what moved.' },
      { title: '2. Instant Reaction Before Thinking', detail: 'Thalamus triggers rapid amygdala reaction BEFORE conscious cortical appraisal finishes.' },
      { title: '3. Cortical Catch-Up Later', detail: 'You already gasped and jumped before reasoning even turns on (note Slide 12 accidentally swapped this label!).' }
    ]
  },
  lazarus: {
    name: 'Lazarus (Slide 11)',
    subtitle: 'Cognitive Appraisal ("Dangerous or Wind?")',
    steps: [
      { title: '1. Sound Detected', detail: 'Rustling sound enters sensory processing—meaning is still undecided.' },
      { title: '2. Cognitive Appraisal Gate', detail: 'Mind evaluates ("Is it dangerous or harmless?"), even swiftly outside full awareness.' },
      { title: '3. Appraisal Defines Emotion', detail: 'Deciding "the sound is just the wind" produces calm; deciding "threat!" triggers Fear.' }
    ]
  }
};

export function EmotionTheorySimulator() {
  const [theory, setTheory] = useState<TheoryKey>('schachter-singer');
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => {
      setStep((prev) => {
        if (prev >= 2) {
          setPlaying(false);
          return 2;
        }
        return prev + 1;
      });
    }, 1500);
    return () => window.clearInterval(t);
  }, [playing]);

  const info = THEORY_DATA[theory];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium tracking-wide text-slate-500 uppercase dark:text-slate-400">
            Interactive Pathway Comparator · 5 Theories of Emotion
          </p>
          <h4 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
            {info.name}: {info.subtitle}
          </h4>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (step >= 2 && !playing) setStep(0);
              setPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-sky-700 whitespace-nowrap shrink-0"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStep((s) => (s >= 2 ? 0 : s + 1));
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap shrink-0"
          >
            <SkipForward className="h-3.5 w-3.5" />
            Step Forward
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStep(0);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-1.5">
        {(Object.keys(THEORY_DATA) as TheoryKey[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => {
              setTheory(key);
              setStep(0);
              setPlaying(false);
            }}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition whitespace-nowrap ${
              theory === key
                ? 'border-sky-600 bg-sky-50 text-sky-800 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-200'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {THEORY_DATA[key].name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
          <svg viewBox="0 0 640 210" className="h-auto w-full" role="img" aria-label="Emotion theory neural sequence">
            <defs>
              <marker id="arrow-emo" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,1 L7,4 L0,7 Z" className="fill-sky-600 dark:fill-sky-400" />
              </marker>
            </defs>

            {/* Box 1: Stimulus */}
            <rect
              x="20"
              y="62"
              width="140"
              height="80"
              rx="10"
              className={`stroke-2 ${
                step === 0
                  ? 'fill-sky-50 stroke-sky-600 dark:fill-sky-950/60 dark:stroke-sky-400'
                  : 'fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700'
              }`}
            />
            <text x="90" y="92" textAnchor="middle" className="fill-slate-500 text-[10px] font-semibold uppercase dark:fill-slate-400">
              STAGE 1
            </text>
            <text x="90" y="112" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-slate-100">
              Forest Noise / Event
            </text>

            <line x1="160" y1="102" x2="216" y2="102" className="stroke-sky-600 stroke-2 dark:stroke-sky-400" markerEnd="url(#arrow-emo)" />

            {/* Box 2: Mechanism */}
            <rect
              x="220"
              y="44"
              width="200"
              height="116"
              rx="10"
              className={`stroke-2 ${
                step === 1
                  ? 'fill-sky-50 stroke-sky-600 dark:fill-sky-950/60 dark:stroke-sky-400'
                  : 'fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700'
              }`}
            />
            <text x="320" y="72" textAnchor="middle" className="fill-slate-500 text-[10px] font-semibold uppercase dark:fill-slate-400">
              STAGE 2 · CORE DRIVER
            </text>
            <text x="320" y="96" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-slate-100">
              {theory === 'james-lange'
                ? 'Body Arousal First'
                : theory === 'cannon-bard'
                ? 'Body + Emotion Together'
                : theory === 'schachter-singer'
                ? 'Arousal + Context Label'
                : theory === 'zajonc-ledoux'
                ? 'Instant Low-Road Reaction'
                : 'Cognitive Appraisal Gate'}
            </text>
            <text x="320" y="118" textAnchor="middle" className="fill-slate-600 text-[10.5px] dark:fill-slate-400">
              {theory === 'cannon-bard'
                ? 'Parallel signals fire simultaneously'
                : theory === 'schachter-singer'
                ? '2 Factors combine for identity'
                : theory === 'zajonc-ledoux'
                ? 'Happens BEFORE conscious thought'
                : theory === 'lazarus'
                ? '"Is it dangerous or just wind?"'
                : 'Trembling precedes fear label'}
            </text>

            <line x1="420" y1="102" x2="476" y2="102" className="stroke-emerald-600 stroke-2 dark:stroke-emerald-400" markerEnd="url(#arrow-emo)" />

            {/* Box 3: Final Experience */}
            <rect
              x="480"
              y="62"
              width="140"
              height="80"
              rx="10"
              className={`stroke-2 ${
                step === 2
                  ? 'fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/50 dark:stroke-emerald-400'
                  : 'fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700'
              }`}
            />
            <text x="550" y="92" textAnchor="middle" className="fill-slate-500 text-[10px] font-semibold uppercase dark:fill-slate-400">
              STAGE 3
            </text>
            <text x="550" y="112" textAnchor="middle" className="fill-emerald-800 text-[12px] font-bold dark:fill-emerald-300">
              Conscious Emotion
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-center rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
          <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-sky-700 dark:text-sky-300">
            <span>{info.steps[step].title}</span>
            <span className="font-mono-num text-slate-500 dark:text-slate-400">{step + 1} / 3</span>
          </div>
          <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {info.steps[step].detail}
          </p>
        </div>
      </div>
    </div>
  );
}

export function RegulationAgpdSimulator() {
  const [strategy, setStrategy] = useState<'reappraisal' | 'suppression'>('reappraisal');
  const [scores, setScores] = useState({ A: 3, G: 4, P: 4, D: 2 });

  const dominantKey = (Object.keys(scores) as (keyof typeof scores)[]).reduce((a, b) =>
    scores[a] >= scores[b] ? a : b
  );
  const labelMap: Record<keyof typeof scores, string> = {
    A: 'Action (Plunges straight in)',
    G: 'Goal-Directed (Big picture & target first)',
    P: 'People-Person (Team morale & harmony first)',
    D: 'Detailed (Facts, structure & specs first)'
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-medium tracking-wide text-slate-500 uppercase dark:text-slate-400">
              Interactive Emotion Fork · Reappraisal vs. Suppression
            </p>
            <h4 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
              Upstream Cognitive Reappraisal vs. Downstream Suppression Cost
            </h4>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setStrategy('reappraisal')}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition whitespace-nowrap ${
                strategy === 'reappraisal'
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-200'
                  : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              Cognitive Reappraisal
            </button>
            <button
              type="button"
              onClick={() => setStrategy('suppression')}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition whitespace-nowrap ${
                strategy === 'suppression'
                  ? 'border-amber-600 bg-amber-50 text-amber-800 dark:border-amber-500 dark:bg-amber-950/60 dark:text-amber-200'
                  : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              Suppression
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
          <svg viewBox="0 0 640 165" className="h-auto w-full" role="img" aria-label="Reappraisal vs suppression timeline">
            <rect x="20" y="42" width="145" height="72" rx="10" className="fill-white stroke-slate-300 stroke-2 dark:fill-slate-900 dark:stroke-slate-700" />
            <text x="92" y="72" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-slate-100">
              Trigger Event
            </text>
            <text x="92" y="92" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">
              Mean comment / setback
            </text>

            <line x1="165" y1="78" x2="218" y2="78" className="stroke-slate-400 stroke-2 dark:stroke-slate-600" />

            <rect
              x="220"
              y="36"
              width="180"
              height="84"
              rx="10"
              className={`stroke-2 ${
                strategy === 'reappraisal'
                  ? 'fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/50 dark:stroke-emerald-400'
                  : 'fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700'
              }`}
            />
            <text x="310" y="62" textAnchor="middle" className="fill-slate-500 text-[10px] font-semibold uppercase dark:fill-slate-400">
              EARLY INTERVENTION
            </text>
            <text x="310" y="82" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-slate-100">
              {strategy === 'reappraisal' ? '● Reason Reframes Trigger' : 'Unchecked Spike Builds'}
            </text>
            <text x="310" y="102" textAnchor="middle" className="fill-slate-600 text-[10px] dark:fill-slate-400">
              {strategy === 'reappraisal' ? 'Internal Stress Drops Early' : 'Heart Rate & Tension Surge'}
            </text>

            <line x1="400" y1="78" x2="452" y2="78" className="stroke-slate-400 stroke-2 dark:stroke-slate-600" />

            <rect
              x="454"
              y="36"
              width="166"
              height="84"
              rx="10"
              className={`stroke-2 ${
                strategy === 'suppression'
                  ? 'fill-amber-50 stroke-amber-600 dark:fill-amber-950/50 dark:stroke-amber-400'
                  : 'fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/50 dark:stroke-emerald-400'
              }`}
            />
            <text x="537" y="62" textAnchor="middle" className="fill-slate-500 text-[10px] font-semibold uppercase dark:fill-slate-400">
              PHYSIOLOGICAL OUTCOME
            </text>
            <text x="537" y="82" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-slate-100">
              {strategy === 'reappraisal' ? 'Calm Judgment & Poise' : '▲ Poker Face / High Load'}
            </text>
            <text x="537" y="102" textAnchor="middle" className="fill-slate-600 text-[10px] dark:fill-slate-400">
              {strategy === 'reappraisal' ? 'Protects health & clarity' : 'Tactical only; costly if chronic'}
            </text>
          </svg>
        </div>
      </div>

      {/* Interactive AGPD Profiler */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              AGPD Work Tendency Quick Profiler
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Adjust your natural starting tendencies (0–5) to see how EI Social Awareness balances group roles.
            </p>
          </div>
          <span className="font-mono-num text-xs font-semibold text-sky-700 dark:text-sky-300">
            Lead Style: {labelMap[dominantKey]}
          </span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {(['A', 'G', 'P', 'D'] as const).map((k) => (
            <div key={k} className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
                <span>{k === 'A' ? 'Action' : k === 'G' ? 'Goal-Directed' : k === 'P' ? 'People-Person' : 'Detailed'}</span>
                <span className="font-mono-num text-sky-700 dark:text-sky-300">{scores[k]}/5</span>
              </div>
              <input
                type="range"
                min={0}
                max={5}
                value={scores[k]}
                onChange={(e) => setScores((prev) => ({ ...prev, [k]: Number(e.target.value) }))}
                className="w-full accent-sky-600"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const STOP_STEPS = [
  { letter: 'S', title: 'Stop', detail: 'Pause whatever reactive text, sigh, or doomscroll you are about to do.' },
  { letter: 'T', title: 'Take a Breath', detail: 'Take 5 slow, intentional breaths so your autonomic nervous system decelerates.' },
  { letter: 'O', title: 'Observe Kindly', detail: 'Notice passing thoughts, emotions, and tight shoulders without harsh self-judgment.' },
  { letter: 'P', title: 'Proceed Mindfully', detail: 'Choose one calm, values-aligned next action rather than an impulsive reflex.' }
];

export function StressManagementSimulator() {
  const [gasStep, setGasStep] = useState(0);
  const [gasPlaying, setGasPlaying] = useState(false);
  const [recoveryActive, setRecoveryActive] = useState(false);

  // Live 4-7-8 Breathing timer
  const [breathingOn, setBreathingOn] = useState(false);
  const [breathTick, setBreathTick] = useState(0); // 0..18 total 19s cycle

  // Strengths wheel 1..5
  const [strengths, setStrengths] = useState([4, 3, 5, 3, 4]);
  const strengthLabels = ['Problem-Solving', 'Faith / Values', 'Humor', 'Social Ties', 'Self-Care'];

  // S.T.O.P. active letter
  const [stopIdx, setStopIdx] = useState(0);

  useEffect(() => {
    if (!gasPlaying) return;
    const t = window.setInterval(() => {
      setGasStep((p) => {
        if (p >= 2) {
          setGasPlaying(false);
          return 2;
        }
        return p + 1;
      });
    }, 1700);
    return () => window.clearInterval(t);
  }, [gasPlaying]);

  useEffect(() => {
    if (!breathingOn) return;
    const t = window.setInterval(() => {
      setBreathTick((prev) => (prev + 1) % 19);
    }, 1000);
    return () => window.clearInterval(t);
  }, [breathingOn]);

  const breathPhase =
    breathTick < 4
      ? { label: 'Inhale Nose', remaining: 4 - breathTick, tone: 'text-sky-600 dark:text-sky-400' }
      : breathTick < 11
      ? { label: 'Hold Gently', remaining: 11 - breathTick, tone: 'text-amber-600 dark:text-amber-400' }
      : { label: 'Slow Exhale', remaining: 19 - breathTick, tone: 'text-emerald-600 dark:text-emerald-400' };

  const gasDescriptions = [
    {
      title: 'Phase 1 · Alarm Reaction',
      detail: 'Brief initial shock dip below baseline resistance, followed immediately by adrenaline mobilization ("fight or flight").'
    },
    {
      title: 'Phase 2 · Resistance',
      detail: 'Body sustains elevated high-alert output above baseline. Danger: outward deadlines still get met while sleep debt and headaches silently accumulate.'
    },
    {
      title: recoveryActive ? 'Phase 2 Protected · Recovery Intervention' : 'Phase 3 · Exhaustion Collapse',
      detail: recoveryActive
        ? '● S.T.O.P., 4-7-8 breathing, cognitive reframing, exercise & social support replenish energy BEFORE reserves collapse.'
        : '▲ Exhaustion: Unbuffered chronic load empties reserves—resistance crashes below baseline into illness, forgetfulness & burnout.'
    }
  ];

  // Radar polygon points for 5-axis Strengths Wheel
  const cx = 135;
  const cy = 130;
  const maxR = 82;
  const polygonPoints = strengths
    .map((val, i) => {
      const angle = (-Math.PI / 2) + (i * 2 * Math.PI) / 5;
      const r = (val / 5) * maxR;
      return `${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="space-y-4">
      {/* Selye GAS Simulator */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium tracking-wide text-slate-500 uppercase dark:text-slate-400">
              Interactive Curve · Hans Selye (1976) General Adaptation Syndrome
            </p>
            <h4 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
              3-Phase Stress Trajectory &amp; Burnout Prevention Curve
            </h4>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (gasStep >= 2 && !gasPlaying) setGasStep(0);
                setGasPlaying((p) => !p);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-sky-700 whitespace-nowrap shrink-0"
            >
              {gasPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {gasPlaying ? 'Pause' : 'Play'}
            </button>
            <button
              type="button"
              onClick={() => {
                setGasPlaying(false);
                setGasStep((s) => (s >= 2 ? 0 : s + 1));
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap shrink-0"
            >
              <SkipForward className="h-3.5 w-3.5" />
              Step Forward
            </button>
            <button
              type="button"
              onClick={() => {
                setGasPlaying(false);
                setGasStep(0);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <svg viewBox="0 0 600 220" className="h-auto w-full" role="img" aria-label="Selye General Adaptation Syndrome resistance curve">
              {/* Baseline normal resistance */}
              <line x1="45" y1="130" x2="575" y2="130" className="stroke-slate-400 stroke-[1.25] stroke-dasharray-4 dark:stroke-slate-600" />
              <text x="48" y="124" className="fill-slate-500 text-[9.5px] font-semibold dark:fill-slate-400">
                Normal Resistance Baseline
              </text>

              {/* Phase column dividers */}
              <line x1="200" y1="24" x2="200" y2="195" className="stroke-slate-200 stroke-[1] dark:stroke-slate-800" />
              <line x1="400" y1="24" x2="400" y2="195" className="stroke-slate-200 stroke-[1] dark:stroke-slate-800" />

              <text x="122" y="34" textAnchor="middle" className="fill-slate-700 text-[11px] font-semibold dark:fill-slate-300">
                1. Alarm Reaction
              </text>
              <text x="300" y="34" textAnchor="middle" className="fill-slate-700 text-[11px] font-semibold dark:fill-slate-300">
                2. Resistance
              </text>
              <text x="490" y="34" textAnchor="middle" className="fill-slate-700 text-[11px] font-semibold dark:fill-slate-300">
                {recoveryActive ? 'Protected Recovery' : '3. Exhaustion'}
              </text>

              {/* Resistance Curve */}
              <path
                d={
                  recoveryActive
                    ? 'M 45 130 Q 85 156 125 110 Q 175 56 260 58 Q 345 60 400 72 Q 480 94 565 118'
                    : 'M 45 130 Q 85 156 125 110 Q 175 56 260 58 Q 345 60 400 72 Q 465 118 565 190'
                }
                fill="none"
                className={`stroke-[3] transition-all duration-500 ${
                  recoveryActive ? 'stroke-emerald-600 dark:stroke-emerald-400' : 'stroke-sky-600 dark:stroke-sky-400'
                }`}
              />

              {/* Active cursor dot */}
              <circle
                cx={gasStep === 0 ? 95 : gasStep === 1 ? 300 : 535}
                cy={gasStep === 0 ? 140 : gasStep === 1 ? 59 : recoveryActive ? 112 : 176}
                r="7"
                className={`${
                  gasStep === 2 && !recoveryActive
                    ? 'fill-rose-600 dark:fill-rose-400'
                    : 'fill-emerald-600 dark:fill-emerald-400'
                }`}
              />
            </svg>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            <button
              type="button"
              onClick={() => setRecoveryActive((r) => !r)}
              className={`inline-flex w-full items-center justify-center gap-2 rounded-lg border px-3 py-2 text-center text-xs font-semibold leading-snug transition ${
                recoveryActive
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-200'
                  : 'border-amber-500 bg-amber-50 text-amber-800 dark:border-amber-500 dark:bg-amber-950/50 dark:text-amber-200'
              }`}
            >
              <HeartPulse className="h-4 w-4 shrink-0" />
              <span>{recoveryActive ? '● Coping & Rest Applied (Prevented Collapse)' : '▲ Unbuffered Chronic Load (Simulate Recovery)'}</span>
            </button>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
              <div className="mb-1 flex items-center justify-between text-xs font-semibold text-sky-700 dark:text-sky-300">
                <span>{gasDescriptions[gasStep].title}</span>
                <span className="font-mono-num text-slate-500 dark:text-slate-400">{gasStep + 1} / 3</span>
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {gasDescriptions[gasStep].detail}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Live 4-7-8 Breathing Timer + S.T.O.P. + Strengths Wheel */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* 4-7-8 & S.T.O.P. */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Wind className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
              <h4 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                4-7-8 Breathing &amp; S.T.O.P. Reset
              </h4>
            </div>
            <button
              type="button"
              onClick={() => {
                setBreathTick(0);
                setBreathingOn((b) => !b);
              }}
              className="rounded-lg bg-sky-600 px-3 py-1 text-xs font-semibold text-white transition hover:bg-sky-700 whitespace-nowrap shrink-0"
            >
              {breathingOn ? 'Stop Timer' : 'Start 4-7-8'}
            </button>
          </div>

          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/70">
            <div>
              <p className="text-[11px] font-medium text-slate-500 uppercase dark:text-slate-400">
                Live Cadence (4s · 7s · 8s)
              </p>
              <p className={`text-base font-bold ${breathPhase.tone}`}>
                {breathingOn ? breathPhase.label : 'Ready (Inhale 4s · Hold 7s · Exhale 8s)'}
              </p>
            </div>
            <span className="font-mono-num text-2xl font-bold text-slate-900 dark:text-slate-100">
              {breathingOn ? `${breathPhase.remaining}s` : '19s'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {STOP_STEPS.map((st, idx) => (
              <button
                key={st.letter}
                type="button"
                onClick={() => setStopIdx(idx)}
                className={`rounded-lg border px-2 py-1.5 text-center text-xs font-bold transition ${
                  stopIdx === idx
                    ? 'border-sky-600 bg-sky-50 text-sky-800 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-200'
                    : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {st.letter} · {st.title.split(' ')[0]}
              </button>
            ))}
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            <strong className="text-slate-900 dark:text-slate-100">{STOP_STEPS[stopIdx].title}:</strong>{' '}
            {STOP_STEPS[stopIdx].detail}
          </p>
        </div>

        {/* 5-Axis Strengths Wheel */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
          <h4 className="mb-1 font-display text-base font-semibold text-slate-900 dark:text-slate-100">
            Interactive 5-Axis Strengths Wheel (Rate 1–5)
          </h4>
          <p className="mb-3 text-xs text-slate-600 dark:text-slate-400">
            Map your top 5 personal coping strengths from Module 3.3.3’s wheel exercise.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <svg viewBox="0 0 270 250" className="h-48 w-52 shrink-0" role="img" aria-label="5-axis Strengths Wheel radar polygon">
              {[1, 2, 3, 4, 5].map((ring) => (
                <circle
                  key={ring}
                  cx={cx}
                  cy={cy}
                  r={(ring / 5) * maxR}
                  fill="none"
                  className="stroke-slate-200 stroke-1 dark:stroke-slate-700"
                />
              ))}
              {strengthLabels.map((lbl, i) => {
                const angle = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
                const x2 = cx + maxR * Math.cos(angle);
                const y2 = cy + maxR * Math.sin(angle);
                const lx = cx + (maxR + 22) * Math.cos(angle);
                const ly = cy + (maxR + 18) * Math.sin(angle);
                return (
                  <g key={lbl}>
                    <line x1={cx} y1={cy} x2={x2} y2={y2} className="stroke-slate-300 stroke-1 dark:stroke-slate-700" />
                    <text x={lx} y={ly} textAnchor="middle" className="fill-slate-600 text-[9.5px] font-medium dark:fill-slate-300">
                      {lbl}
                    </text>
                  </g>
                );
              })}
              <polygon
                points={polygonPoints}
                className="fill-sky-500/25 stroke-sky-600 stroke-2 dark:fill-sky-400/25 dark:stroke-sky-400"
              />
            </svg>
            <div className="w-full space-y-2">
              {strengthLabels.map((lbl, i) => (
                <div key={lbl} className="text-xs">
                  <div className="flex justify-between font-medium text-slate-700 dark:text-slate-300">
                    <span>{lbl}</span>
                    <span className="font-mono-num text-sky-700 dark:text-sky-300">{strengths[i]}/5</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={5}
                    value={strengths[i]}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setStrengths((prev) => prev.map((x, idx) => (idx === i ? val : x)));
                    }}
                    className="w-full accent-sky-600"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
