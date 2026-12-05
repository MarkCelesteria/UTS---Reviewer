import React, { useEffect, useState } from 'react';
import { Play, Pause, SkipForward, RotateCcw, Moon, Sun, CheckCircle2 } from 'lucide-react';

export function MemorySleepSimulator() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [practiceReps, setPracticeReps] = useState(12);
  const [restorativeSleep, setRestorativeSleep] = useState(true);
  const [attended, setAttended] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => {
      setStep((prev) => {
        if (prev >= 4) {
          setPlaying(false);
          return 4;
        }
        return prev + 1;
      });
    }, 1500);
    return () => window.clearInterval(t);
  }, [playing]);

  const myelinWidth = 2 + Math.round((practiceReps / 20) * 6);
  const fpnActivity = Math.max(20, 92 - practiceReps * 3);
  const defaultNet = Math.min(90, 28 + practiceReps * 3);

  const stageExplanation = [
    {
      title: 'Stage 0 · Sensory Reception',
      detail: 'External sights/sounds enter Sensory Memory briefly (~0.5–2s). Without focused Attention, stimuli vanish immediately.'
    },
    {
      title: 'Stage 1 · Working Memory Buffer (10–15s / max 1m)',
      detail: attended
        ? 'Attention gates info into Short-Term / Working Memory. Maintenance rehearsal keeps it circulating up to ~1 minute.'
        : '▲ Attention Missing: Divided focus (e.g., scrolling phone) prevents encoding into Working Memory!'
    },
    {
      title: 'Stage 2 · Synaptic Transmission & Myelin Thickening',
      detail: `Electrochemical firing releases Acetylcholine, Glutamate, Dopamine & Norepinephrine. At ${practiceReps} reps, myelin sheath widens to ${myelinWidth}px, automating execution (FPN ${fpnActivity}% ↓, Default Network ${defaultNet}% ↑).`
    },
    {
      title: 'Stage 3 · Sleep Reverse-Firing Consolidation',
      detail: restorativeSleep
        ? '● Restorative Sleep Active: Hippocampus receives fewer waking signals, fires in reverse to recharge, and transfers STM -> durable LTM.'
        : '▲ All-Nighter Alert: Zero sleep prevents hippocampal reverse firing—material remains stuck in fragile Working Memory.'
    },
    {
      title: 'Stage 4 · Long-Term Retrieval & Flow',
      detail:
        restorativeSleep && attended
          ? '● Exam Retrieval Ready: Consolidated LTM traces return smoothly into Working Memory like walking a cleared forest trail.'
          : '▲ Weak Retrieval: Incomplete attention or missing sleep fragments LTM trace strength during applied exam questions.'
    }
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium tracking-wide text-slate-500 uppercase dark:text-slate-400">
            Interactive Neuro-Memory Sandbox · Atkinson-Shiffrin + Sleep + Myelin
          </p>
          <h4 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
            Memory Encoding, Myelin & Reverse-Firing Simulator
          </h4>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (step >= 4 && !playing) setStep(0);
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
              setStep((s) => (s >= 4 ? 0 : s + 1));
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

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
          <svg viewBox="0 0 640 280" className="h-auto w-full" role="img" aria-label="Atkinson-Shiffrin memory and myelin consolidation diagram">
            <defs>
              <marker id="arrow-mem" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,1 L7,4 L0,7 Z" className="fill-sky-600 dark:fill-sky-400" />
              </marker>
            </defs>

            {/* Sensory Box */}
            <rect
              x="20"
              y="32"
              width="136"
              height="74"
              rx="10"
              className={`stroke-2 transition-colors ${
                step === 0
                  ? 'fill-sky-50 stroke-sky-600 dark:fill-sky-950/60 dark:stroke-sky-400'
                  : 'fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700'
              }`}
            />
            <text x="88" y="56" textAnchor="middle" className="fill-slate-500 text-[10px] font-semibold uppercase dark:fill-slate-400">
              1. SENSORY
            </text>
            <text x="88" y="75" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold dark:fill-slate-100">
              Stimulus Input
            </text>
            <text x="88" y="92" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">
              &lt; 2s Raw Trace
            </text>

            <line
              x1="156"
              y1="69"
              x2="210"
              y2="69"
              className={`stroke-2 ${attended ? 'stroke-sky-600 dark:stroke-sky-400' : 'stroke-rose-500 stroke-dasharray-4'}`}
              markerEnd="url(#arrow-mem)"
            />
            <text x="183" y="58" textAnchor="middle" className="fill-slate-600 text-[9.5px] font-semibold dark:fill-slate-400">
              {attended ? 'Attention' : 'Distracted'}
            </text>

            {/* Working Memory Box */}
            <rect
              x="212"
              y="32"
              width="176"
              height="74"
              rx="10"
              className={`stroke-2 transition-colors ${
                step === 1
                  ? 'fill-sky-50 stroke-sky-600 dark:fill-sky-950/60 dark:stroke-sky-400'
                  : 'fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700'
              }`}
            />
            <text x="300" y="55" textAnchor="middle" className="fill-slate-500 text-[10px] font-semibold uppercase dark:fill-slate-400">
              2. WORKING MEMORY
            </text>
            <text x="300" y="74" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold dark:fill-slate-100">
              10–15s (max ~1m)
            </text>
            <text x="300" y="92" textAnchor="middle" className="fill-sky-700 text-[10px] dark:fill-sky-300">
              Maintenance Rehearsal Loop
            </text>

            {/* Sleep Reverse Firing Arrow STM -> LTM */}
            <line
              x1="388"
              y1="62"
              x2="452"
              y2="62"
              className={`stroke-2 ${restorativeSleep ? 'stroke-emerald-600 dark:stroke-emerald-400' : 'stroke-amber-500'}`}
              markerEnd="url(#arrow-mem)"
            />
            <text x="420" y="50" textAnchor="middle" className="fill-slate-600 text-[9.5px] font-semibold dark:fill-slate-400">
              {restorativeSleep ? 'Sleep Encode' : 'No Sleep'}
            </text>

            {/* Retrieval LTM -> STM */}
            <line
              x1="452"
              y1="84"
              x2="388"
              y2="84"
              className="stroke-slate-400 stroke-[1.75] dark:stroke-slate-600"
              markerEnd="url(#arrow-mem)"
            />
            <text x="420" y="100" textAnchor="middle" className="fill-slate-500 text-[9.5px] dark:fill-slate-400">
              Retrieval
            </text>

            {/* Long-Term Memory Box */}
            <rect
              x="454"
              y="32"
              width="166"
              height="74"
              rx="10"
              className={`stroke-2 transition-colors ${
                step >= 3
                  ? restorativeSleep && attended
                    ? 'fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/50 dark:stroke-emerald-400'
                    : 'fill-amber-50 stroke-amber-600 dark:fill-amber-950/50 dark:stroke-amber-400'
                  : 'fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700'
              }`}
            />
            <text x="537" y="55" textAnchor="middle" className="fill-slate-500 text-[10px] font-semibold uppercase dark:fill-slate-400">
              3. LONG-TERM
            </text>
            <text x="537" y="74" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold dark:fill-slate-100">
              Durable Schema Archive
            </text>
            <text x="537" y="92" textAnchor="middle" className="fill-emerald-700 text-[10px] dark:fill-emerald-300">
              {restorativeSleep ? '● Hippocampal Reverse-Fire' : '▲ Incomplete Archive'}
            </text>

            {/* Lower Axon + Myelin Sheath Visualizer */}
            <rect
              x="20"
              y="138"
              width="600"
              height="120"
              rx="10"
              className={`stroke-2 ${
                step === 2
                  ? 'fill-sky-50/70 stroke-sky-600 dark:fill-sky-950/40 dark:stroke-sky-400'
                  : 'fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-800'
              }`}
            />
            <text x="36" y="160" className="fill-slate-700 text-[11px] font-semibold dark:fill-slate-200">
              BIOLOGICAL REMODELING: Myelination ({practiceReps} reps · {myelinWidth}px sheath) &amp; Network Shift
            </text>

            {/* Axon fiber */}
            <line x1="60" y1="192" x2="430" y2="192" className="stroke-slate-500 stroke-[4] dark:stroke-slate-400" />
            {[90, 170, 250, 330].map((mx) => (
              <rect
                key={mx}
                x={mx}
                y={192 - myelinWidth - 4}
                width="62"
                height={(myelinWidth + 4) * 2}
                rx="6"
                className="fill-sky-500/35 stroke-sky-600 stroke-[1.5] transition-all dark:fill-sky-400/25 dark:stroke-sky-400"
              />
            ))}
            <text x="60" y="232" className="fill-slate-600 text-[10.5px] dark:fill-slate-300">
              Synapse Signals: Acetylcholine · Glutamate · Dopamine · Norepinephrine
            </text>
            <text x="455" y="186" className="fill-slate-700 text-[10.5px] font-semibold dark:fill-slate-200">
              FPN &amp; DAN: {fpnActivity}% ↓
            </text>
            <text x="455" y="206" className="fill-emerald-700 text-[10.5px] font-semibold dark:fill-emerald-300">
              Default Net: {defaultNet}% ↑
            </text>
            <text x="455" y="226" className="fill-slate-500 text-[10px] dark:fill-slate-400">
              (Automated Trail)
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div>
              <div className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span>Spaced Practice Repetitions (Forest Trail)</span>
                <span className="font-mono-num text-sky-700 dark:text-sky-300">{practiceReps} sessions</span>
              </div>
              <input
                type="range"
                min={1}
                max={20}
                value={practiceReps}
                onChange={(e) => setPracticeReps(Number(e.target.value))}
                className="w-full accent-sky-600"
              />
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setAttended((a) => !a)}
                className={`rounded-lg border px-2.5 py-2 text-center text-xs font-semibold transition ${
                  attended
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-200'
                    : 'border-rose-500 bg-rose-50 text-rose-800 dark:border-rose-500 dark:bg-rose-950/50 dark:text-rose-200'
                }`}
              >
                {attended ? '● Focused Attention' : '▲ Multitasking'}
              </button>
              <button
                type="button"
                onClick={() => setRestorativeSleep((s) => !s)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-center text-xs font-semibold transition ${
                  restorativeSleep
                    ? 'border-sky-600 bg-sky-50 text-sky-800 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-200'
                    : 'border-amber-500 bg-amber-50 text-amber-800 dark:border-amber-500 dark:bg-amber-950/50 dark:text-amber-200'
                }`}
              >
                {restorativeSleep ? <Moon className="h-3.5 w-3.5 shrink-0" /> : <Sun className="h-3.5 w-3.5 shrink-0" />}
                <span>{restorativeSleep ? '8h Sleep Consolidation' : '0h All-Nighter'}</span>
              </button>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
            <div className="mb-1 flex items-center justify-between text-xs font-semibold text-sky-700 dark:text-sky-300">
              <span>{stageExplanation[step].title}</span>
              <span className="font-mono-num text-slate-500 dark:text-slate-400">{step + 1} / 5</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {stageExplanation[step].detail}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function GoalsMindsetSimulator() {
  const [mindsetMode, setMindsetMode] = useState<'growth' | 'fixed'>('growth');
  const [smartChecks, setSmartChecks] = useState({
    specific: true,
    measurable: true,
    attainable: true,
    relevant: true,
    timeBound: false
  });
  const [fixedScore, setFixedScore] = useState(1);
  const [growthScore, setGrowthScore] = useState(3);

  const smartCount = Object.values(smartChecks).filter(Boolean).length;
  const smartReady = smartCount === 5;

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-medium tracking-wide text-slate-500 uppercase dark:text-slate-400">
              Interactive Architecture · Maslow, Bandura, Dweck &amp; Locke-Latham
            </p>
            <h4 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
              Maslow Pyramid, Mindset Toggle &amp; Live SMART Goal Grader
            </h4>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Maslow Pyramid + Bandura Loop SVG */}
          <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
            <svg viewBox="0 0 420 260" className="h-auto w-full" role="img" aria-label="Maslow Hierarchy of Needs Pyramid">
              {[
                { label: '5. Self-Actualization', points: '210,18 166,60 254,60', yText: 48, fill: 'fill-sky-600/85 dark:fill-sky-400/80' },
                { label: '4. Esteem', points: '164,63 130,104 290,104 256,63', yText: 89, fill: 'fill-sky-500/75 dark:fill-sky-500/65' },
                { label: '3. Love & Belonging', points: '128,107 95,148 325,148 292,107', yText: 132, fill: 'fill-teal-600/75 dark:fill-teal-500/60' },
                { label: '2. Safety', points: '93,151 60,192 360,192 327,151', yText: 176, fill: 'fill-emerald-600/75 dark:fill-emerald-500/60' },
                { label: '1. Physiological', points: '58,195 24,238 396,238 362,195', yText: 222, fill: 'fill-slate-600/80 dark:fill-slate-600/80' }
              ].map((tier) => (
                <g key={tier.label}>
                  <polygon points={tier.points} className={`${tier.fill} stroke-white stroke-[1.5] dark:stroke-slate-900`} />
                  <text x="210" y={tier.yText} textAnchor="middle" className="fill-white text-[11px] font-semibold">
                    {tier.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          {/* Right: Dweck Toggle + SMART Builder */}
          <div className="lg:col-span-6 space-y-4">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  Dweck Mindset Simulator (Setback Response)
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setMindsetMode('growth')}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold transition whitespace-nowrap ${
                      mindsetMode === 'growth'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    Growth
                  </button>
                  <button
                    type="button"
                    onClick={() => setMindsetMode('fixed')}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold transition whitespace-nowrap ${
                      mindsetMode === 'fixed'
                        ? 'bg-amber-600 text-white'
                        : 'bg-white text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    Fixed
                  </button>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {mindsetMode === 'growth'
                  ? '● Growth Mindset (Scale 11–20): Treats a 60% midterm as a training cue—reviews error logs, seeks peer modeling, and builds Bandura Mastery Experiences.'
                  : '▲ Fixed Mindset (Scale 1–10): Reads failure as permanent lack of talent, avoids negative feedback, and views hard effort as pointless.'}
              </p>
              <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                <label className="block">
                  <span className="text-slate-600 dark:text-slate-400">Fixed Tendency (0–3): {fixedScore}</span>
                  <input
                    type="range"
                    min={0}
                    max={3}
                    value={fixedScore}
                    onChange={(e) => setFixedScore(Number(e.target.value))}
                    className="mt-1 w-full accent-amber-600"
                  />
                </label>
                <label className="block">
                  <span className="text-slate-600 dark:text-slate-400">Growth Tendency (0–3): {growthScore}</span>
                  <input
                    type="range"
                    min={0}
                    max={3}
                    value={growthScore}
                    onChange={(e) => setGrowthScore(Number(e.target.value))}
                    className="mt-1 w-full accent-emerald-600"
                  />
                </label>
              </div>
              <p className="mt-1.5 font-mono-num text-[11px] font-medium text-slate-700 dark:text-slate-300">
                Profile Readout: {growthScore >= fixedScore ? '● Net Growth Orientation' : '▲ Net Fixed Risk — reframe effort as neural training'}
              </p>
            </div>

            {/* Interactive SMART Grader */}
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  Locke &amp; Latham SMART Goal Checker
                </span>
                <span
                  className={`font-mono-num text-xs font-semibold ${
                    smartReady ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
                  }`}
                >
                  {smartCount}/5 · {smartReady ? '● SMART READY' : '▲ INCOMPLETE'}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { key: 'specific', label: 'Specific (20 Qs/mod)' },
                  { key: 'measurable', label: 'Measurable (≥85%)' },
                  { key: 'attainable', label: 'Attainable (45 min)' },
                  { key: 'relevant', label: 'Relevant (Finals)' },
                  { key: 'timeBound', label: 'Time-bound (By Fri)' }
                ].map((item) => {
                  const active = smartChecks[item.key as keyof typeof smartChecks];
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() =>
                        setSmartChecks((prev) => ({
                          ...prev,
                          [item.key]: !prev[item.key as keyof typeof smartChecks]
                        }))
                      }
                      className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium transition whitespace-nowrap ${
                        active
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-200'
                          : 'border-slate-300 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
