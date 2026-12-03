import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, Check, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from './badge';
import { Button } from './button';
import { NumberTicker } from './number-ticker';
import { BorderBeam } from './border-beam';
import { ShaderMeshCard, ShaderMeshVariant } from './shader-mesh-card';

export type StudioBlockType =
  | 'hero'
  | 'stats'
  | 'features'
  | 'pricing'
  | 'marquee'
  | 'cta';

export type StudioBlockSurface = 'glass' | 'aurora' | 'neon' | 'minimal';

export interface StudioBlockConfig {
  id: string;
  type: StudioBlockType;
  label: string;
  badge: string;
  title: string;
  subtitle: string;
  ctaText: string;
  surface: StudioBlockSurface;
  withBeam: boolean;
  visible: boolean;
}

export interface BentoBlockRendererProps {
  block: StudioBlockConfig;
  selected?: boolean;
  compact?: boolean;
  onSelect?: () => void;
  onActionClick?: (block: StudioBlockConfig) => void;
}

const SURFACE_CLASS: Record<StudioBlockSurface, string> = {
  glass: 'bg-card/75 backdrop-blur-xl border-border/70',
  aurora:
    'bg-gradient-to-br from-primary/15 via-card/90 to-cyan-500/10 border-primary/30 backdrop-blur-xl',
  neon: 'bg-zinc-950/95 text-white border-primary/50 shadow-[0_0_30px_-8px_hsl(var(--primary)/0.45)]',
  minimal: 'bg-background/90 border-border/50',
};

export const BentoBlockRenderer: React.FC<BentoBlockRendererProps> = ({
  block,
  selected = false,
  compact = false,
  onSelect,
  onActionClick,
}) => {
  if (!block.visible) return null;

  const isNeon = block.surface === 'neon';
  const mutedClass = isNeon ? 'text-zinc-300' : 'text-muted-foreground';

  return (
    <motion.div
      layout
      onClick={onSelect}
      className={cn(
        'relative rounded-2xl border p-5 sm:p-7 transition-all overflow-hidden cursor-pointer',
        SURFACE_CLASS[block.surface],
        selected
          ? 'ring-2 ring-primary ring-offset-2 ring-offset-background shadow-xl'
          : 'hover:border-primary/40',
        compact && 'p-4'
      )}
    >
      {block.withBeam && <BorderBeam size={200} duration={10} />}

      {block.type === 'hero' && (
        <div className="text-center max-w-2xl mx-auto py-3 space-y-4">
          <Badge variant="glow" withPulse className="mx-auto">
            {block.badge || 'v3.0 Release'}
          </Badge>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
            {block.title}
          </h2>
          <p className={cn('text-sm sm:text-base leading-relaxed', mutedClass)}>
            {block.subtitle}
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Button
              variant="glow"
              onClick={(e) => {
                e.stopPropagation();
                onActionClick?.(block);
              }}
            >
              <Sparkles className="w-4 h-4 mr-1.5" />
              {block.ctaText || 'Get Started'}
            </Button>
            <Button
              variant="outline"
              onClick={(e) => {
                e.stopPropagation();
                onActionClick?.(block);
              }}
            >
              Documentation
              <ArrowUpRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      )}

      {block.type === 'stats' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <Badge variant="secondary" className="mb-1.5 text-[10px]">
                {block.badge}
              </Badge>
              <h3 className="text-lg sm:text-xl font-extrabold">{block.title}</h3>
              <p className={cn('text-xs mt-0.5', mutedClass)}>{block.subtitle}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { label: 'Render Speed', val: 120, suffix: ' FPS', delta: '+42%' },
              { label: 'Runtime Lag', val: 0, suffix: 'ms', delta: 'Zero CSS-in-JS' },
              { label: 'Components', val: 65, suffix: '+', delta: 'Tree-Shaken' },
            ].map((stat, i) => (
              <div
                key={i}
                className={cn(
                  'rounded-xl border p-4',
                  isNeon ? 'bg-white/5 border-white/10' : 'bg-background/60 border-border/60'
                )}
              >
                <div className={cn('text-[11px] font-semibold uppercase tracking-wider', mutedClass)}>
                  {stat.label}
                </div>
                <div className="text-2xl font-black text-primary mt-1">
                  <NumberTicker value={stat.val} suffix={stat.suffix} />
                </div>
                <div className="text-[11px] text-emerald-500 font-semibold mt-1">
                  {stat.delta}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {block.type === 'features' && (
        <div className="space-y-4">
          <div>
            <Badge variant="glow" className="mb-1.5 text-[10px]">
              {block.badge}
            </Badge>
            <h3 className="text-lg sm:text-xl font-extrabold">{block.title}</h3>
            <p className={cn('text-xs sm:text-sm mt-0.5', mutedClass)}>{block.subtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(['aurora', 'cyber'] as ShaderMeshVariant[]).map((variant, idx) => (
              <ShaderMeshCard
                key={variant}
                variant={variant}
                badge={idx === 0 ? 'GPU Accelerated' : 'Any-Hex Dynamic'}
                title={idx === 0 ? 'Spring Physics Core' : 'Zero-Lag Mesh Tokens'}
                subtitle={
                  idx === 0
                    ? 'Fluid 120 FPS motion curves with automatic reduced-motion fallback.'
                    : 'Instant CSS variable switching without full-tree React re-renders.'
                }
              />
            ))}
          </div>
        </div>
      )}

      {block.type === 'pricing' && (
        <div className="space-y-4">
          <div className="text-center max-w-xl mx-auto">
            <Badge variant="secondary" className="mb-1.5 text-[10px]">
              {block.badge}
            </Badge>
            <h3 className="text-lg sm:text-xl font-extrabold">{block.title}</h3>
            <p className={cn('text-xs sm:text-sm mt-0.5', mutedClass)}>{block.subtitle}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {[
              {
                name: 'Community MIT',
                price: '$0',
                desc: 'Full 65+ component suite & CLI generator.',
                features: ['All React + Tailwind components', '1,000+ Animated Icons', 'Any-Hex Theme Engine'],
                featured: false,
              },
              {
                name: 'Studio Pro Kit',
                price: '$49',
                desc: 'Enterprise templates, Figma tokens & priority updates.',
                features: ['Visual Page Composer TSX Export', 'Multi-Brand Design Tokens', 'Commercial License'],
                featured: true,
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={cn(
                  'relative rounded-xl border p-5 flex flex-col justify-between gap-4',
                  plan.featured
                    ? 'border-primary bg-primary/10 shadow-glow'
                    : isNeon
                      ? 'border-white/15 bg-white/5'
                      : 'border-border/70 bg-background/60'
                )}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm">{plan.name}</span>
                    {plan.featured && (
                      <Badge variant="glow" className="text-[10px]">
                        Popular
                      </Badge>
                    )}
                  </div>
                  <div className="text-3xl font-black mt-2">
                    {plan.price}
                    <span className={cn('text-xs font-medium ml-1', mutedClass)}>/ lifetime</span>
                  </div>
                  <p className={cn('text-xs mt-1', mutedClass)}>{plan.desc}</p>
                  <ul className="mt-3 space-y-1.5 text-xs">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Button
                  variant={plan.featured ? 'glow' : 'outline'}
                  size="sm"
                  className="w-full"
                  onClick={(e) => {
                    e.stopPropagation();
                    onActionClick?.(block);
                  }}
                >
                  {plan.featured ? block.ctaText || 'Choose Pro' : 'Start Free'}
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {block.type === 'marquee' && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-1">
          <div>
            <Badge variant="outline" className="text-[10px] mb-1">
              {block.badge}
            </Badge>
            <h3 className="text-base font-extrabold">{block.title}</h3>
            <p className={cn('text-xs', mutedClass)}>{block.subtitle}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {['React 18/19', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Radix UI'].map((tag) => (
              <span
                key={tag}
                className={cn(
                  'px-2.5 py-1 rounded-full text-[11px] font-semibold border',
                  isNeon ? 'bg-white/10 border-white/15' : 'bg-muted/70 border-border'
                )}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {block.type === 'cta' && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1 max-w-xl">
            <Badge variant="glow" className="text-[10px]">
              {block.badge}
            </Badge>
            <h3 className="text-xl font-black">{block.title}</h3>
            <p className={cn('text-xs sm:text-sm', mutedClass)}>{block.subtitle}</p>
          </div>
          <Button
            variant="glow"
            size="lg"
            onClick={(e) => {
              e.stopPropagation();
              onActionClick?.(block);
            }}
            className="shrink-0"
          >
            <Zap className="w-4 h-4 mr-1.5" />
            {block.ctaText || 'Launch Now'}
          </Button>
        </div>
      )}
    </motion.div>
  );
};

export function generateStudioPageTsx(blocks: StudioBlockConfig[], pageTitle = 'DoniGeneratedPage'): string {
  const activeBlocks = blocks.filter((b) => b.visible);
  const blockCode = activeBlocks
    .map((b) => {
      if (b.type === 'hero') {
        return `      {/* Hero Section */}
      <section className="rounded-2xl border p-8 text-center space-y-4 bg-card/80 backdrop-blur-xl">
        <Badge variant="glow" withPulse>${b.badge}</Badge>
        <h1 className="text-4xl font-black tracking-tight">${b.title}</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">${b.subtitle}</p>
        <Button variant="glow">${b.ctaText}</Button>
      </section>`;
      }
      if (b.type === 'stats') {
        return `      {/* KPI Bento Stats */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border p-5 bg-card">
          <div className="text-xs text-muted-foreground">Render Speed</div>
          <div className="text-3xl font-black text-primary"><NumberTicker value={120} suffix=" FPS" /></div>
        </div>
        <div className="rounded-xl border p-5 bg-card">
          <div className="text-xs text-muted-foreground">Runtime Lag</div>
          <div className="text-3xl font-black text-primary"><NumberTicker value={0} suffix="ms" /></div>
        </div>
        <div className="rounded-xl border p-5 bg-card">
          <div className="text-xs text-muted-foreground">Components</div>
          <div className="text-3xl font-black text-primary"><NumberTicker value={65} suffix="+" /></div>
        </div>
      </section>`;
      }
      if (b.type === 'features') {
        return `      {/* Shader Mesh Feature Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ShaderMeshCard
          variant="aurora"
          badge="${b.badge}"
          title="${b.title}"
          subtitle="${b.subtitle}"
        />
        <ShaderMeshCard
          variant="cyber"
          badge="Any-Hex Engine"
          title="Zero-Lag Design Tokens"
          subtitle="Instant CSS variable updates without full React tree re-renders."
        />
      </section>`;
      }
      if (b.type === 'pricing') {
        return `      {/* Pricing Matrix */}
      <section className="rounded-2xl border p-8 space-y-6 bg-card">
        <div className="text-center">
          <Badge variant="secondary">${b.badge}</Badge>
          <h2 className="text-2xl font-extrabold mt-2">${b.title}</h2>
          <p className="text-sm text-muted-foreground">${b.subtitle}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl border p-6">Community MIT — $0</div>
          <div className="rounded-xl border border-primary p-6 bg-primary/10">Studio Pro Kit — $49 (${b.ctaText})</div>
        </div>
      </section>`;
      }
      return `      {/* ${b.label} */}
      <section className="rounded-2xl border p-6 flex flex-col sm:flex-row items-center justify-between gap-4 bg-card">
        <div>
          <Badge variant="glow">${b.badge}</Badge>
          <h3 className="text-xl font-bold mt-1">${b.title}</h3>
          <p className="text-sm text-muted-foreground">${b.subtitle}</p>
        </div>
        <Button variant="glow">${b.ctaText}</Button>
      </section>`;
    })
    .join('\n\n');

  return `import React from 'react';
import { Badge, Button, NumberTicker, ShaderMeshCard } from 'doni-ui';

export function ${pageTitle}() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-12 space-y-8">
${blockCode}
    </main>
  );
}
`;
}
