import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Play,
  RotateCcw,
  Copy,
  Check,
  Sparkles,
  Clock,
  Sliders,
  Layers,
  Repeat,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from './badge';
import { Button } from './button';
import { Slider } from './slider';
import { Switch } from './switch';
import { playUiSound } from '@/lib/sound-effects';

export type SequencePreset = 'cascade' | 'elastic' | 'orbital' | 'slideUp';

export interface MotionSequencerProps {
  className?: string;
  initialPreset?: SequencePreset;
}

const PRESET_META: Record<
  SequencePreset,
  { label: string; desc: string; initial: Record<string, number>; animate: Record<string, number> }
> = {
  cascade: {
    label: 'Cascade Scale',
    desc: 'Crisp scale-up reveal with gentle elevation',
    initial: { opacity: 0, y: 26, scale: 0.86 },
    animate: { opacity: 1, y: 0, scale: 1 },
  },
  elastic: {
    label: 'Elastic Bounce',
    desc: 'High-energy spring overshoot entrance',
    initial: { opacity: 0, scale: 0.45, y: 18 },
    animate: { opacity: 1, scale: 1, y: 0 },
  },
  orbital: {
    label: '3D Rotate-In',
    desc: 'Tilted perspective unfold with depth',
    initial: { opacity: 0, rotate: -14, scale: 0.85, y: 20 },
    animate: { opacity: 1, rotate: 0, scale: 1, y: 0 },
  },
  slideUp: {
    label: 'Kinetic Slide',
    desc: 'Directional horizontal sweep reveal',
    initial: { opacity: 0, x: -32, scale: 0.96 },
    animate: { opacity: 1, x: 0, scale: 1 },
  },
};

const STAGE_ITEMS = [
  { id: '01', title: 'Tokens', tag: '0ms' },
  { id: '02', title: 'Layout', tag: 'Grid' },
  { id: '03', title: 'Surface', tag: 'Glass' },
  { id: '04', title: 'Physics', tag: 'Spring' },
  { id: '05', title: 'Shaders', tag: 'Mesh' },
  { id: '06', title: 'Export', tag: 'TSX' },
];

export const MotionSequencer: React.FC<MotionSequencerProps> = ({
  className,
  initialPreset = 'cascade',
}) => {
  const [preset, setPreset] = useState<SequencePreset>(initialPreset);
  const [staggerMs, setStaggerMs] = useState<number>(85);
  const [stiffness, setStiffness] = useState<number>(360);
  const [damping, setDamping] = useState<number>(22);
  const [autoLoop, setAutoLoop] = useState<boolean>(false);
  const [runKey, setRunKey] = useState<number>(1);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    if (!autoLoop) return;
    const totalCycleMs = Math.max(1800, STAGE_ITEMS.length * staggerMs + 1200);
    const timer = setInterval(() => {
      setRunKey((k) => k + 1);
    }, totalCycleMs);
    return () => clearInterval(timer);
  }, [autoLoop, staggerMs]);

  const activePreset = PRESET_META[preset];

  const triggerReplay = () => {
    setRunKey((k) => k + 1);
    playUiSound('pop');
  };

  const generatedVariantsCode = `// Doni UI v3.1 Motion Sequencer Variants (${activePreset.label})
export const sequencerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: ${(staggerMs / 1000).toFixed(3)},
    },
  },
};

export const sequencerItem = {
  hidden: ${JSON.stringify(activePreset.initial)},
  visible: {
    ...${JSON.stringify(activePreset.animate)},
    transition: {
      type: 'spring',
      stiffness: ${stiffness},
      damping: ${damping},
    },
  },
};`;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(generatedVariantsCode);
    setCopied(true);
    playUiSound('success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={cn(
        'rounded-3xl border border-primary/30 bg-card/85 backdrop-blur-xl p-6 sm:p-8 shadow-glow overflow-hidden',
        className
      )}
    >
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-border/60">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Badge variant="glow" withPulse className="text-[11px]">
              <Sparkles className="w-3 h-3 mr-1" />
              v3.1.0 Motion Sequencer
            </Badge>
            <span className="text-xs font-mono text-muted-foreground">
              Keyframe &amp; Stagger Choreographer
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black tracking-tight">
            Interactive Motion Timeline Studio
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl">
            Fine-tune spring physics and stagger delays across multi-stage UI elements, preview the live timeline track, and copy production Framer Motion variants.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="glow" size="sm" onClick={triggerReplay}>
            <Play className="w-3.5 h-3.5 mr-1.5 fill-current" />
            Play Sequence
          </Button>
          <Button variant="outline" size="sm" onClick={handleCopyCode}>
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 mr-1.5 text-emerald-500" />
                Copied Variants
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 mr-1.5" />
                Copy Motion Code
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 items-start">
        {/* Controls Panel */}
        <div className="lg:col-span-4 space-y-5 rounded-2xl border border-border/60 bg-background/60 p-4 sm:p-5">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-primary" />
                Choreography Preset
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {(Object.keys(PRESET_META) as SequencePreset[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setPreset(key);
                    setRunKey((k) => k + 1);
                    playUiSound('click');
                  }}
                  className={cn(
                    'px-2.5 py-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer text-left',
                    preset === key
                      ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                      : 'bg-card/60 border-border hover:border-primary/40 text-muted-foreground hover:text-foreground'
                  )}
                >
                  {PRESET_META[key].label}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-muted-foreground">{activePreset.desc}</p>
          </div>

          <div className="space-y-3 pt-2 border-t border-border/50">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-primary" />
                  Stagger Delay
                </span>
                <span className="font-mono font-bold text-primary">{staggerMs}ms</span>
              </div>
              <Slider
                value={[staggerMs]}
                min={20}
                max={220}
                step={5}
                onValueChange={(val) => setStaggerMs(val[0])}
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold flex items-center gap-1">
                  <Sliders className="w-3.5 h-3.5 text-primary" />
                  Spring Stiffness
                </span>
                <span className="font-mono font-bold text-primary">{stiffness}</span>
              </div>
              <Slider
                value={[stiffness]}
                min={120}
                max={650}
                step={10}
                onValueChange={(val) => setStiffness(val[0])}
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold">Spring Damping</span>
                <span className="font-mono font-bold text-primary">{damping}</span>
              </div>
              <Slider
                value={[damping]}
                min={8}
                max={45}
                step={1}
                onValueChange={(val) => setDamping(val[0])}
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-border/50">
            <div className="flex items-center gap-2">
              <Repeat className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs font-semibold">Auto Loop Preview</span>
            </div>
            <Switch
              checked={autoLoop}
              onCheckedChange={(checked) => {
                setAutoLoop(checked);
                playUiSound('pop');
              }}
            />
          </div>
        </div>

        {/* Live Stage + Timeline Track */}
        <div className="lg:col-span-8 space-y-5">
          {/* Animated Stage Cards */}
          <div className="rounded-2xl border border-border/60 bg-muted/20 p-5 min-h-[220px] flex items-center justify-center">
            <motion.div
              key={runKey}
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: staggerMs / 1000,
                  },
                },
              }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 w-full"
            >
              {STAGE_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.id}
                  variants={{
                    hidden: activePreset.initial,
                    visible: {
                      ...activePreset.animate,
                      transition: {
                        type: 'spring',
                        stiffness,
                        damping,
                      },
                    },
                  }}
                  whileHover={{ y: -4, scale: 1.03 }}
                  onClick={triggerReplay}
                  className="rounded-xl border border-border/80 bg-card/90 p-4 shadow-sm hover:border-primary/50 hover:shadow-glow transition-colors cursor-pointer flex flex-col justify-between gap-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold text-primary">
                      #{item.id}
                    </span>
                    <Badge variant="outline" className="text-[10px]">
                      +{idx * staggerMs}ms
                    </Badge>
                  </div>
                  <div>
                    <div className="font-bold text-sm">{item.title}</div>
                    <div className="text-[11px] text-muted-foreground">{item.tag} Layer</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Visual Timeline Keyframe Tracks */}
          <div className="rounded-2xl border border-border/60 bg-background/60 p-4 space-y-2.5">
            <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground">
              <span>KEYFRAME TIMELINE TRACK (0ms → {STAGE_ITEMS.length * staggerMs + 350}ms)</span>
              <button
                type="button"
                onClick={triggerReplay}
                className="inline-flex items-center gap-1 text-primary hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Replay Track
              </button>
            </div>

            <div className="space-y-1.5">
              {STAGE_ITEMS.map((item, idx) => {
                const startPct = Math.min(72, idx * 12);
                const widthPct = 26;
                return (
                  <div key={`${item.id}-${runKey}`} className="flex items-center gap-3 text-[11px]">
                    <span className="w-16 font-mono text-muted-foreground truncate">
                      {item.title}
                    </span>
                    <div className="flex-1 h-4 rounded-md bg-muted/60 relative overflow-hidden border border-border/40">
                      <motion.div
                        initial={{ scaleX: 0, opacity: 0.4 }}
                        animate={{ scaleX: 1, opacity: 1 }}
                        transition={{
                          delay: (idx * staggerMs) / 1000,
                          duration: 0.38,
                          ease: 'easeOut',
                        }}
                        style={{
                          left: `${startPct}%`,
                          width: `${widthPct}%`,
                          transformOrigin: 'left center',
                        }}
                        className="absolute top-0.5 bottom-0.5 rounded bg-gradient-to-r from-primary to-cyan-400 shadow-xs"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
