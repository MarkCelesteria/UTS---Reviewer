import React, { useEffect, useState } from 'react';
import { Play, Pause, SkipForward, RotateCcw, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';

export function CitizenshipSimulator() {
  const [parentCitizen, setParentCitizen] = useState<'both-foreign' | 'mother-ph' | 'father-ph'>('mother-ph');
  const [birthPeriod, setBirthPeriod] = useState<'pre-1973' | 'post-1973'>('post-1973');
  const [electedMajority, setElectedMajority] = useState(true);
  const [birthSoil, setBirthSoil] = useState<'philippines' | 'abroad'>('abroad');
  const [naturalized, setNaturalized] = useState(false);

  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStep((prev) => {
        if (prev >= 3) {
          setPlaying(false);
          return 3;
        }
        return prev + 1;
      });
    }, 1500);
    return () => window.clearInterval(timer);
  }, [playing]);

  // Constitutional evaluation under 1987 Art. IV, Sec. 1
  const evaluate = () => {
    if (parentCitizen === 'father-ph') {
      return {
        isCitizen: true,
        clause: 'Art. IV, Sec. 1(2)',
        principle: 'Jus Sanguinis (Paternal Blood)',
        explanation:
          'Regardless of whether born in Manila or abroad, having a Filipino father confers citizenship at birth under Sec. 1(2).'
      };
    }
    if (parentCitizen === 'mother-ph' && birthPeriod === 'post-1973') {
      return {
        isCitizen: true,
        clause: 'Art. IV, Sec. 1(2)',
        principle: 'Jus Sanguinis (Maternal Blood, On/After Jan 17, 1973)',
        explanation:
          'Because birth occurred on or after January 17, 1973, a Filipino mother confers citizenship automatically at birth without needing election.'
      };
    }
    if (parentCitizen === 'mother-ph' && birthPeriod === 'pre-1973') {
      if (electedMajority) {
        return {
          isCitizen: true,
          clause: 'Art. IV, Sec. 1(3)',
          principle: 'Pre-1973 Maternal Election Clause',
          explanation:
            'Born before Jan 17, 1973 to a Filipino mother; formally electing Philippine citizenship upon reaching legal majority satisfies Sec. 1(3).'
        };
      }
      return {
        isCitizen: false,
        clause: 'Unperfected under Sec. 1(3)',
        principle: 'Election Still Required',
        explanation:
          'Born before Jan 17, 1973 of a Filipino mother and alien father without electing citizenship upon reaching age of majority.'
      };
    }
    if (naturalized) {
      return {
        isCitizen: true,
        clause: 'Art. IV, Sec. 1(4)',
        principle: 'Judicial Naturalization',
        explanation:
          'Judicial adoption clothing a foreign national with native-born privileges, entailing renunciation of former nationality and allegiance to the Philippine body politic.'
      };
    }
    return {
      isCitizen: false,
      clause: 'Not a Citizen by Birth or Naturalization',
      principle: 'Jus Soli Does Not Apply',
      explanation:
        birthSoil === 'philippines'
          ? 'Even when born inside Philippine soil, foreign parents alone confer zero Philippine citizenship because the Philippines follows Jus Sanguinis, not Jus Soli.'
          : 'Neither parent holds Philippine citizenship and no naturalization decree has been granted.'
    };
  };

  const verdict = evaluate();

  const stepDescriptions = [
    {
      title: '1. Inspect Birthplace vs. Bloodline',
      detail: `Soil selected: ${birthSoil === 'philippines' ? 'Philippines' : 'Foreign Country'}. Constitutional check rejects Jus Soli and inspects parental blood (Jus Sanguinis).`
    },
    {
      title: '2. Check Parental Citizenship & Jan 17, 1973 Divide',
      detail: `Parent line: ${
        parentCitizen === 'father-ph'
          ? 'Filipino Father'
          : parentCitizen === 'mother-ph'
          ? `Filipino Mother (${birthPeriod === 'pre-1973' ? 'Born before Jan 17, 1973' : 'Born on/after Jan 17, 1973'})`
          : 'Both Foreign Parents'
      }.`
    },
    {
      title: '3. Check Election / Judicial Naturalization',
      detail:
        parentCitizen === 'mother-ph' && birthPeriod === 'pre-1973'
          ? `Majority Election status: ${electedMajority ? 'Elected' : 'Not yet elected'}.`
          : `Naturalization judicial decree: ${naturalized ? 'Granted (former allegiance renounced)' : 'None'}.`
    },
    {
      title: '4. Constitutional Ruling & Democratic Duty',
      detail: `${verdict.clause}: ${verdict.explanation}`
    }
  ];

  const activeStep = stepDescriptions[step];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium tracking-wide text-slate-500 uppercase dark:text-slate-400">
            Interactive Simulator · 1987 Constitution Art. IV, Sec. 1
          </p>
          <h4 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
            Constitutional Citizenship Decision Flowchart
          </h4>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (step >= 3 && !playing) setStep(0);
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
              setStep((s) => (s >= 3 ? 0 : s + 1));
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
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
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left Stage */}
        <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
          <svg
            viewBox="0 0 640 280"
            className="h-auto w-full"
            role="img"
            aria-label="Constitutional citizenship decision flow diagram"
          >
            <defs>
              <marker id="arrow-cit" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,1 L7,4 L0,7 Z" className="fill-slate-400 dark:fill-slate-500" />
              </marker>
            </defs>

            {/* Node 1: Birth Soil */}
            <rect
              x="20"
              y="26"
              width="140"
              height="68"
              rx="10"
              className={`stroke-2 transition-colors ${
                step === 0
                  ? 'fill-sky-50 stroke-sky-600 dark:fill-sky-950/70 dark:stroke-sky-400'
                  : 'fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700'
              }`}
            />
            <text x="90" y="50" textAnchor="middle" className="fill-slate-500 text-[10px] font-semibold uppercase dark:fill-slate-400">
              STEP 1 · BIRTHPLACE
            </text>
            <text x="90" y="70" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold dark:fill-slate-100">
              {birthSoil === 'philippines' ? 'Born in PH Soil' : 'Born Abroad'}
            </text>
            <text x="90" y="85" textAnchor="middle" className="fill-amber-700 text-[10px] dark:fill-amber-400">
              Jus Soli = Ignored
            </text>

            <line x1="160" y1="60" x2="198" y2="60" className="stroke-slate-400 stroke-[1.75] dark:stroke-slate-600" markerEnd="url(#arrow-cit)" />

            {/* Node 2: Jus Sanguinis */}
            <rect
              x="200"
              y="20"
              width="195"
              height="82"
              rx="10"
              className={`stroke-2 transition-colors ${
                step === 1
                  ? 'fill-sky-50 stroke-sky-600 dark:fill-sky-950/70 dark:stroke-sky-400'
                  : 'fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700'
              }`}
            />
            <text x="297" y="42" textAnchor="middle" className="fill-slate-500 text-[10px] font-semibold uppercase dark:fill-slate-400">
              STEP 2 · JUS SANGUINIS
            </text>
            <text x="297" y="61" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold dark:fill-slate-100">
              {parentCitizen === 'father-ph'
                ? 'Filipino Father'
                : parentCitizen === 'mother-ph'
                ? 'Filipino Mother'
                : 'Both Parents Foreign'}
            </text>
            <text x="297" y="80" textAnchor="middle" className="fill-slate-600 text-[10.5px] dark:fill-slate-400">
              {parentCitizen === 'mother-ph'
                ? birthPeriod === 'pre-1973'
                  ? 'Born < Jan 17, 1973'
                  : 'Born ≥ Jan 17, 1973'
                : 'Blood-Right Check'}
            </text>

            <line x1="395" y1="60" x2="438" y2="60" className="stroke-slate-400 stroke-[1.75] dark:stroke-slate-600" markerEnd="url(#arrow-cit)" />

            {/* Node 3: Election or Naturalization */}
            <rect
              x="440"
              y="26"
              width="180"
              height="68"
              rx="10"
              className={`stroke-2 transition-colors ${
                step === 2
                  ? 'fill-sky-50 stroke-sky-600 dark:fill-sky-950/70 dark:stroke-sky-400'
                  : 'fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700'
              }`}
            />
            <text x="530" y="48" textAnchor="middle" className="fill-slate-500 text-[10px] font-semibold uppercase dark:fill-slate-400">
              STEP 3 · SPECIAL RULE
            </text>
            <text x="530" y="68" textAnchor="middle" className="fill-slate-900 text-[11.5px] font-semibold dark:fill-slate-100">
              {parentCitizen === 'mother-ph' && birthPeriod === 'pre-1973'
                ? electedMajority
                  ? 'Elected at Majority'
                  : 'No Election Yet'
                : parentCitizen === 'both-foreign'
                ? naturalized
                  ? 'Naturalized Decree'
                  : 'No Naturalization'
                : 'Direct Birth Clause'}
            </text>

            <line x1="530" y1="94" x2="530" y2="146" className="stroke-slate-400 stroke-[1.75] dark:stroke-slate-600" markerEnd="url(#arrow-cit)" />

            {/* Node 4: Final Verdict Box */}
            <rect
              x="40"
              y="150"
              width="560"
              height="106"
              rx="12"
              className={`stroke-2 transition-colors ${
                step === 3
                  ? verdict.isCitizen
                    ? 'fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/50 dark:stroke-emerald-400'
                    : 'fill-amber-50 stroke-amber-600 dark:fill-amber-950/50 dark:stroke-amber-400'
                  : 'fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700'
              }`}
            />
            <text x="64" y="178" className="fill-slate-500 text-[10.5px] font-semibold uppercase dark:fill-slate-400">
              STEP 4 · CONSTITUTIONAL VERDICT ({verdict.principle})
            </text>
            <text
              x="64"
              y="204"
              className={`text-[15px] font-bold ${
                verdict.isCitizen
                  ? 'fill-emerald-700 dark:fill-emerald-300'
                  : 'fill-amber-700 dark:fill-amber-300'
              }`}
            >
              {verdict.isCitizen ? '● FILIPINO CITIZEN' : '▲ NOT FILIPINO CITIZEN'} — {verdict.clause}
            </text>
            <text x="64" y="230" className="fill-slate-700 text-[11px] dark:fill-slate-300">
              {verdict.explanation.slice(0, 86)}
            </text>
            <text x="64" y="246" className="fill-slate-700 text-[11px] dark:fill-slate-300">
              {verdict.explanation.slice(86, 172)}
            </text>
          </svg>
        </div>

        {/* Right Controls */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div>
              <span className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Parental Citizenship
              </span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'mother-ph', label: 'Mother PH' },
                  { id: 'father-ph', label: 'Father PH' },
                  { id: 'both-foreign', label: 'Both Foreign' }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setParentCitizen(opt.id as typeof parentCitizen)}
                    className={`flex-1 min-w-[96px] rounded-lg border px-2.5 py-1.5 text-center text-xs font-medium transition ${
                      parentCitizen === opt.id
                        ? 'border-sky-600 bg-sky-50 text-sky-800 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-200'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div>
                <span className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Birthplace Soil
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setBirthSoil('philippines')}
                    className={`flex-1 rounded-lg border px-2 py-1.5 text-center text-xs font-medium transition whitespace-nowrap ${
                      birthSoil === 'philippines'
                        ? 'border-sky-600 bg-sky-50 text-sky-800 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-200'
                        : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    Manila (PH)
                  </button>
                  <button
                    type="button"
                    onClick={() => setBirthSoil('abroad')}
                    className={`flex-1 rounded-lg border px-2 py-1.5 text-center text-xs font-medium transition whitespace-nowrap ${
                      birthSoil === 'abroad'
                        ? 'border-sky-600 bg-sky-50 text-sky-800 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-200'
                        : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    Abroad
                  </button>
                </div>
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Jan 17, 1973 Cutoff
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setBirthPeriod('pre-1973')}
                    className={`flex-1 rounded-lg border px-2 py-1.5 text-center text-xs font-medium transition whitespace-nowrap ${
                      birthPeriod === 'pre-1973'
                        ? 'border-sky-600 bg-sky-50 text-sky-800 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-200'
                        : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    Before
                  </button>
                  <button
                    type="button"
                    onClick={() => setBirthPeriod('post-1973')}
                    className={`flex-1 rounded-lg border px-2 py-1.5 text-center text-xs font-medium transition whitespace-nowrap ${
                      birthPeriod === 'post-1973'
                        ? 'border-sky-600 bg-sky-50 text-sky-800 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-200'
                        : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    On/After
                  </button>
                </div>
              </div>
            </div>

            {parentCitizen === 'mother-ph' && birthPeriod === 'pre-1973' && (
              <label className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={electedMajority}
                  onChange={(e) => setElectedMajority(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-sky-600"
                />
                Elected Philippine citizenship at legal majority (Sec. 1(3))
              </label>
            )}

            {parentCitizen === 'both-foreign' && (
              <label className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={naturalized}
                  onChange={(e) => setNaturalized(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-sky-600"
                />
                Granted Judicial Naturalization (Sec. 1(4))
              </label>
            )}
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
            <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
              {verdict.isCitizen ? (
                <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              )}
              <span>{activeStep.title}</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {activeStep.detail}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

const WARNING_SIGNS_13 = [
  'Reduced sleep to spend more time online',
  'Frequent checking of email/messages throughout the day',
  'Lying about duration of internet use when alone',
  'Anger or distress when denied internet access',
  'Altered perception of how much time passed online',
  'Decreased time in studying, sports, or socializing',
  'Neglecting old friends for new online acquaintances',
  'Choosing internet over spending time with family/friends',
  'Distress and irritation when interrupted while online',
  'Breaking self-set time limits repeatedly',
  'Moody, irritable, or frustrated when offline',
  'Anxious urge to check messages and get back online',
  'Losing interest in hobbies enjoyed before internet access'
];

export function DigitalSelfVisualizer() {
  const [era, setEra] = useState<'past' | 'present'>('present');
  const [checkedSigns, setCheckedSigns] = useState<number[]>([]);
  const [simStep, setSimStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => {
      setSimStep((prev) => {
        if (prev >= 3) {
          setPlaying(false);
          return 3;
        }
        return prev + 1;
      });
    }, 1600);
    return () => window.clearInterval(t);
  }, [playing]);

  const toggleSign = (idx: number) => {
    setCheckedSigns((prev) => (prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]));
  };

  const simSteps = [
    {
      label: '1. Digital Identification Gate',
      desc: 'Platforms require an ID/username; you engage in Selective Self-Presentation to craft your public "wall" persona.'
    },
    {
      label: '2. Extended Self & Avatar Embodiment (Belk / Bartle)',
      desc: 'Digital possessions, badges, and idealized avatars become memory markers integrated into real-world identity.'
    },
    {
      label: '3. Online Disinhibition Crossroads',
      desc: 'Screen anonymity lowers filters: positive openness fosters growth, whereas negative disinhibition drives oversharing and hostility.'
    },
    {
      label: '4. Effort Inversion Check',
      desc:
        era === 'present'
          ? 'At present, being Public on the Wall is zero-effort DEFAULT; keeping your Private Self protected requires conscious boundaries.'
          : 'In the past, staying Private was zero-effort DEFAULT; reaching a wide Public audience required formal effort.'
    }
  ];

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium tracking-wide text-slate-500 uppercase dark:text-slate-400">
              Interactive Diagram · Belk Extended Self & Public Wall Shift
            </p>
            <h4 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
              Private Self vs. Public Self Effort Simulator
            </h4>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (simStep >= 3 && !playing) setSimStep(0);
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
                setSimStep((s) => (s >= 3 ? 0 : s + 1));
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
                setSimStep(0);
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
            <svg viewBox="0 0 600 230" className="h-auto w-full" role="img" aria-label="Private vs public wall effort comparison">
              {/* Background grid lines */}
              <line x1="60" y1="180" x2="560" y2="180" className="stroke-slate-300 stroke-[1.5] dark:stroke-slate-700" />
              <text x="310" y="26" textAnchor="middle" className="fill-slate-700 text-[12px] font-semibold dark:fill-slate-200">
                {era === 'present' ? 'AT PRESENT: Public Wall = Default · Private = Effortful' : 'IN THE PAST: Private = Default · Public = Effortful'}
              </text>

              {/* Private Self Bar */}
              <rect
                x="110"
                y={era === 'present' ? 56 : 138}
                width="140"
                height={era === 'present' ? 124 : 42}
                rx="8"
                className={`transition-all duration-500 ${
                  era === 'present' ? 'fill-amber-500/85 dark:fill-amber-400/80' : 'fill-emerald-600/85 dark:fill-emerald-400/80'
                }`}
              />
              <text x="180" y={era === 'present' ? 84 : 163} textAnchor="middle" className="fill-white text-[12px] font-bold">
                {era === 'present' ? 'HIGH EFFORT' : 'LOW EFFORT'}
              </text>
              <text x="180" y="202" textAnchor="middle" className="fill-slate-800 text-[12px] font-semibold dark:fill-slate-200">
                Private Self
              </text>
              <text x="180" y="218" textAnchor="middle" className="fill-slate-500 text-[10.5px] dark:fill-slate-400">
                {era === 'present' ? '● Must configure privacy' : '● Natural Default'}
              </text>

              {/* Public Self Bar */}
              <rect
                x="350"
                y={era === 'present' ? 138 : 56}
                width="140"
                height={era === 'present' ? 42 : 124}
                rx="8"
                className={`transition-all duration-500 ${
                  era === 'present' ? 'fill-sky-600/85 dark:fill-sky-400/80' : 'fill-amber-500/85 dark:fill-amber-400/80'
                }`}
              />
              <text x="420" y={era === 'present' ? 163 : 84} textAnchor="middle" className="fill-white text-[12px] font-bold">
                {era === 'present' ? 'DEFAULT (0 EFFORT)' : 'HIGH EFFORT'}
              </text>
              <text x="420" y="202" textAnchor="middle" className="fill-slate-800 text-[12px] font-semibold dark:fill-slate-200">
                Public Self ("On the Wall")
              </text>
              <text x="420" y="218" textAnchor="middle" className="fill-slate-500 text-[10.5px] dark:fill-slate-400">
                {era === 'present' ? '▲ Instant auto-broadcast' : '● Formal publishing'}
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div>
              <span className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Historical Baseline Toggle
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setEra('past')}
                  className={`flex-1 min-w-[110px] rounded-lg border px-3 py-2 text-xs font-semibold transition whitespace-nowrap ${
                    era === 'past'
                      ? 'border-sky-600 bg-sky-50 text-sky-800 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-200'
                      : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  In the Past
                </button>
                <button
                  type="button"
                  onClick={() => setEra('present')}
                  className={`flex-1 rounded-lg border px-3 py-2 text-xs font-semibold transition whitespace-nowrap ${
                    era === 'present'
                      ? 'border-sky-600 bg-sky-50 text-sky-800 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-200'
                      : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  At Present
                </button>
              </div>
            </div>

            <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
              <div className="flex items-center justify-between text-xs font-semibold text-sky-700 dark:text-sky-300">
                <span>{simSteps[simStep].label}</span>
                <span className="font-mono-num text-slate-500 dark:text-slate-400">{simStep + 1} / 4</span>
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {simSteps[simStep].desc}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 13 Warning Signs Interactive Self-Check */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              13 Warning Signs of Pathologic Internet Use (Self-Audit Checklist)
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Select habits you recognize from Module 2.5’s clinical screening list to review risk level.
            </p>
          </div>
          <div className="font-mono-num text-sm font-semibold text-slate-900 dark:text-slate-100">
            {checkedSigns.length} / 13 Signs ·{' '}
            <span
              className={
                checkedSigns.length >= 5
                  ? 'text-rose-600 dark:text-rose-400'
                  : checkedSigns.length >= 2
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-emerald-600 dark:text-emerald-400'
              }
            >
              {checkedSigns.length >= 5
                ? '▲ ELEVATED HABIT RISK'
                : checkedSigns.length >= 2
                ? '▲ WATCH BOUNDARIES'
                : '● BALANCED'}
            </span>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {WARNING_SIGNS_13.map((sign, idx) => {
            const checked = checkedSigns.includes(idx);
            return (
              <button
                key={sign}
                type="button"
                onClick={() => toggleSign(idx)}
                className={`flex items-start gap-2.5 rounded-lg border px-3 py-2 text-left text-xs transition ${
                  checked
                    ? 'border-amber-500 bg-amber-50 text-amber-950 dark:border-amber-500/70 dark:bg-amber-950/40 dark:text-amber-100'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300'
                }`}
              >
                <CheckCircle2
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    checked ? 'text-amber-600 dark:text-amber-400' : 'text-slate-400'
                  }`}
                />
                <span>{sign}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
