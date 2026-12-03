import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutGrid,
  Plus,
  ArrowUp,
  ArrowDown,
  Copy,
  Trash2,
  Eye,
  EyeOff,
  Monitor,
  Tablet,
  Smartphone,
  Code2,
  Check,
  Download,
  RotateCcw,
  Sparkles,
  Sliders,
  Layers,
  X,
} from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Switch } from '../ui/switch';
import { useToast } from '../ui/toast';
import {
  BentoBlockRenderer,
  StudioBlockConfig,
  StudioBlockSurface,
  StudioBlockType,
  generateStudioPageTsx,
} from '../ui/bento-composer';
import { cn, transitions } from '@/lib/utils';
import { playUiSound } from '@/lib/sound-effects';

interface BlueprintPreset {
  id: string;
  name: string;
  emoji: string;
  blocks: StudioBlockConfig[];
}

const BLUEPRINTS: BlueprintPreset[] = [
  {
    id: 'ai-saas',
    name: 'AI SaaS Launchpad',
    emoji: '🚀',
    blocks: [
      {
        id: 'b-hero-1',
        type: 'hero',
        label: 'Hero Banner',
        badge: 'Doni UI v3.0 Studio',
        title: 'Ship AI Interfaces at 120 FPS',
        subtitle:
          'Compose production-ready landing pages with zero-runtime CSS tokens, holographic shaders, and spring physics.',
        ctaText: 'Deploy Workspace',
        surface: 'aurora',
        withBeam: true,
        visible: true,
      },
      {
        id: 'b-stats-1',
        type: 'stats',
        label: 'KPI Bento Stats',
        badge: 'Telemetry',
        title: 'Real-Time Engine Benchmarks',
        subtitle: 'Measured across production React 18/19 and Next.js App Router builds.',
        ctaText: 'Inspect',
        surface: 'glass',
        withBeam: false,
        visible: true,
      },
      {
        id: 'b-features-1',
        type: 'features',
        label: 'Shader Mesh Cards',
        badge: 'Holographic Shaders',
        title: 'Interactive Surface Architecture',
        subtitle: 'Cursor-reactive refraction and dynamic theme tokens built right in.',
        ctaText: 'Explore',
        surface: 'glass',
        withBeam: false,
        visible: true,
      },
      {
        id: 'b-pricing-1',
        type: 'pricing',
        label: 'SaaS Pricing Matrix',
        badge: 'Transparent Licensing',
        title: 'Start Free, Scale Infinitely',
        subtitle: 'MIT-licensed open core plus Studio Pro design token tooling.',
        ctaText: 'Upgrade to Pro',
        surface: 'aurora',
        withBeam: true,
        visible: true,
      },
    ],
  },
  {
    id: 'cyber-portfolio',
    name: 'Cyberpunk Dev Portfolio',
    emoji: '⚡',
    blocks: [
      {
        id: 'c-hero',
        type: 'hero',
        label: 'Neon Hero',
        badge: 'Creative Technologist',
        title: 'Design Engineer & Motion Architect',
        subtitle:
          'Crafting spatial web experiences, custom WebGL shaders, and ultra-responsive UI systems.',
        ctaText: 'View Case Studies',
        surface: 'neon',
        withBeam: true,
        visible: true,
      },
      {
        id: 'c-marquee',
        type: 'marquee',
        label: 'Tech Stack Strip',
        badge: 'Core Stack',
        title: 'Production Toolchain',
        subtitle: 'Zero-compromise frontend performance across modern browsers.',
        ctaText: 'Stack',
        surface: 'neon',
        withBeam: false,
        visible: true,
      },
      {
        id: 'c-features',
        type: 'features',
        label: 'Shader Showcase',
        badge: 'Featured Systems',
        title: 'Spatial Design Experiments',
        subtitle: 'Interactive cards with real-time tilt and chromatic dispersion.',
        ctaText: 'Inspect',
        surface: 'neon',
        withBeam: false,
        visible: true,
      },
      {
        id: 'c-cta',
        type: 'cta',
        label: 'Contact Banner',
        badge: 'Open for Q4',
        title: 'Let’s Build Something Unforgettable',
        subtitle: 'Available for design systems consulting and flagship product launches.',
        ctaText: 'Book Discovery Call',
        surface: 'aurora',
        withBeam: true,
        visible: true,
      },
    ],
  },
  {
    id: 'fintech-hub',
    name: 'Fintech Command Hub',
    emoji: '📊',
    blocks: [
      {
        id: 'f-stats',
        type: 'stats',
        label: 'Live Metrics',
        badge: 'Global Ledger',
        title: 'Sub-Millisecond Settlement Telemetry',
        subtitle: 'Streaming real-time throughput metrics across edge regions.',
        ctaText: 'Audit',
        surface: 'glass',
        withBeam: true,
        visible: true,
      },
      {
        id: 'f-features',
        type: 'features',
        label: 'Security Architecture',
        badge: 'Zero-Trust Core',
        title: 'Enterprise Grade UI Primitives',
        subtitle: 'WCAG 2.2 AA accessible controls with deterministic keyboard navigation.',
        ctaText: 'Inspect',
        surface: 'minimal',
        withBeam: false,
        visible: true,
      },
      {
        id: 'f-cta',
        type: 'cta',
        label: 'Enterprise CTA',
        badge: 'SOC2 Ready',
        title: 'Migrate Your Design System Today',
        subtitle: 'Drop-in CLI installation with full TypeScript safety.',
        ctaText: 'Run npx doni-ui init',
        surface: 'aurora',
        withBeam: false,
        visible: true,
      },
    ],
  },
];

const BLOCK_TEMPLATES: { type: StudioBlockType; label: string; badge: string; title: string; subtitle: string; ctaText: string }[] = [
  {
    type: 'hero',
    label: 'Hero Banner',
    badge: 'New Release',
    title: 'Next-Gen Interactive Hero',
    subtitle: 'High-impact typography with spring-animated CTAs and border beam highlights.',
    ctaText: 'Get Started',
  },
  {
    type: 'stats',
    label: 'KPI Bento Stats',
    badge: 'Live Telemetry',
    title: 'Performance Benchmarks',
    subtitle: 'Animated NumberTicker metrics adapting automatically to your active color.',
    ctaText: 'View Metrics',
  },
  {
    type: 'features',
    label: 'Shader Mesh Cards',
    badge: 'v3.0 Shaders',
    title: 'Holographic Feature Grid',
    subtitle: 'Cursor-reactive aurora mesh cards with 3D perspective.',
    ctaText: 'Explore',
  },
  {
    type: 'pricing',
    label: 'SaaS Pricing Matrix',
    badge: 'Plans',
    title: 'Simple, Transparent Pricing',
    subtitle: 'Conversion-focused two-column pricing block with highlighted Pro tier.',
    ctaText: 'Start Pro Trial',
  },
  {
    type: 'marquee',
    label: 'Tech Stack Strip',
    badge: 'Ecosystem',
    title: 'Built With Modern Standards',
    subtitle: 'Full compatibility with Vite, Next.js App Router, and Tailwind CSS.',
    ctaText: 'Learn More',
  },
  {
    type: 'cta',
    label: 'Action Banner',
    badge: 'Launch Ready',
    title: 'Ready to Ship Faster?',
    subtitle: 'Install components individually or export your entire composed page.',
    ctaText: 'Export TSX',
  },
];

export const StudioView: React.FC = () => {
  const { toast, triggerConfetti } = useToast();
  const [blocks, setBlocks] = useState<StudioBlockConfig[]>(BLUEPRINTS[0].blocks);
  const [selectedId, setSelectedId] = useState<string>(BLUEPRINTS[0].blocks[0].id);
  const [viewport, setViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [copiedTsx, setCopiedTsx] = useState(false);

  const selectedBlock = useMemo(
    () => blocks.find((b) => b.id === selectedId) || blocks[0] || null,
    [blocks, selectedId]
  );

  const generatedTsx = useMemo(() => generateStudioPageTsx(blocks), [blocks]);

  const applyBlueprint = (bp: BlueprintPreset) => {
    const cloned = bp.blocks.map((b) => ({
      ...b,
      id: `${b.type}-${Math.random().toString(36).slice(2, 7)}`,
    }));
    setBlocks(cloned);
    setSelectedId(cloned[0]?.id || '');
    playUiSound('chime');
    toast({
      title: `Loaded "${bp.name}" Blueprint`,
      description: `${cloned.length} interactive blocks loaded into the canvas.`,
      type: 'success',
    });
  };

  const addBlock = (tpl: (typeof BLOCK_TEMPLATES)[number]) => {
    const newBlock: StudioBlockConfig = {
      id: `${tpl.type}-${Date.now().toString(36)}`,
      type: tpl.type,
      label: tpl.label,
      badge: tpl.badge,
      title: tpl.title,
      subtitle: tpl.subtitle,
      ctaText: tpl.ctaText,
      surface: 'glass',
      withBeam: tpl.type === 'hero',
      visible: true,
    };
    setBlocks((prev) => [...prev, newBlock]);
    setSelectedId(newBlock.id);
    playUiSound('pop');
  };

  const moveBlock = (id: string, dir: -1 | 1) => {
    setBlocks((prev) => {
      const idx = prev.findIndex((b) => b.id === id);
      if (idx < 0) return prev;
      const targetIdx = idx + dir;
      if (targetIdx < 0 || targetIdx >= prev.length) return prev;
      const copy = [...prev];
      const [item] = copy.splice(idx, 1);
      copy.splice(targetIdx, 0, item);
      return copy;
    });
    playUiSound('click');
  };

  const duplicateBlock = (id: string) => {
    setBlocks((prev) => {
      const idx = prev.findIndex((b) => b.id === id);
      if (idx < 0) return prev;
      const orig = prev[idx];
      const clone: StudioBlockConfig = {
        ...orig,
        id: `${orig.type}-${Date.now().toString(36)}`,
        label: `${orig.label} (Copy)`,
      };
      const next = [...prev];
      next.splice(idx + 1, 0, clone);
      setSelectedId(clone.id);
      return next;
    });
    playUiSound('pop');
  };

  const deleteBlock = (id: string) => {
    setBlocks((prev) => {
      const filtered = prev.filter((b) => b.id !== id);
      if (selectedId === id) {
        setSelectedId(filtered[0]?.id || '');
      }
      return filtered;
    });
    playUiSound('click');
  };

  const updateSelected = (patch: Partial<StudioBlockConfig>) => {
    if (!selectedBlock) return;
    setBlocks((prev) =>
      prev.map((b) => (b.id === selectedBlock.id ? { ...b, ...patch } : b))
    );
  };

  const handleCopyTsx = () => {
    navigator.clipboard.writeText(generatedTsx);
    setCopiedTsx(true);
    playUiSound('success');
    triggerConfetti();
    toast({
      title: 'React TSX Code Copied!',
      description: 'Paste directly into your Next.js or Vite app.',
      type: 'success',
    });
    setTimeout(() => setCopiedTsx(false), 2000);
  };

  const handleDownloadTsx = () => {
    const blob = new Blob([generatedTsx], { type: 'text/typescript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'DoniGeneratedPage.tsx';
    a.click();
    URL.revokeObjectURL(url);
    playUiSound('success');
    toast({
      title: 'Downloaded DoniGeneratedPage.tsx',
      description: 'Ready for production deployment.',
      type: 'success',
    });
  };

  return (
    <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Studio Header Banner */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={transitions.springGentle}
        className="rounded-2xl border border-primary/30 bg-gradient-to-r from-primary/10 via-card/80 to-cyan-500/10 p-5 sm:p-6 backdrop-blur-xl"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge variant="glow" withPulse>
                ✨ Doni UI v3.0 Flagship
              </Badge>
              <span className="text-xs font-mono text-muted-foreground">
                Visual Page &amp; Bento Composer
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Apex Visual Page Studio
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl">
              Assemble live Doni UI landing pages visually, tweak copy and shader surfaces in real time, preview across devices, and export clean React TSX.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {BLUEPRINTS.map((bp) => (
              <Button
                key={bp.id}
                variant="outline"
                size="sm"
                onClick={() => applyBlueprint(bp)}
                className="text-xs bg-background/70"
              >
                <span className="mr-1.5">{bp.emoji}</span>
                {bp.name}
              </Button>
            ))}
            <Button
              variant="glow"
              size="sm"
              onClick={() => {
                setShowCodeModal(true);
                playUiSound('chime');
              }}
              className="text-xs font-bold"
            >
              <Code2 className="w-3.5 h-3.5 mr-1.5" />
              Export TSX ({blocks.filter((b) => b.visible).length})
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Main 3-Column Studio Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT SIDEBAR: Block Library & Layers */}
        <div className="lg:col-span-3 space-y-4">
          {/* Add Block Palette */}
          <div className="rounded-2xl border border-border/70 bg-card/75 backdrop-blur-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Plus className="w-3.5 h-3.5 text-primary" />
                Add Section Block
              </h2>
              <span className="text-[10px] font-mono text-muted-foreground">6 Types</span>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-1.5">
              {BLOCK_TEMPLATES.map((tpl) => (
                <button
                  key={tpl.type}
                  type="button"
                  onClick={() => addBlock(tpl)}
                  className="flex items-center justify-between px-3 py-2 rounded-xl border border-border/60 bg-background/60 hover:bg-primary/10 hover:border-primary/40 text-xs font-semibold transition-all cursor-pointer text-left"
                >
                  <span className="truncate">{tpl.label}</span>
                  <Plus className="w-3.5 h-3.5 text-primary shrink-0" />
                </button>
              ))}
            </div>
          </div>

          {/* Layer Stack */}
          <div className="rounded-2xl border border-border/70 bg-card/75 backdrop-blur-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-primary" />
                Canvas Layers ({blocks.length})
              </h2>
              <button
                type="button"
                onClick={() => applyBlueprint(BLUEPRINTS[0])}
                className="text-[11px] text-muted-foreground hover:text-primary flex items-center gap-1 cursor-pointer"
                title="Reset to default blueprint"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            </div>

            <div className="space-y-1.5 max-h-[340px] overflow-y-auto pr-1">
              {blocks.map((block, index) => {
                const isSelected = selectedBlock?.id === block.id;
                return (
                  <div
                    key={block.id}
                    onClick={() => {
                      setSelectedId(block.id);
                      playUiSound('click');
                    }}
                    className={cn(
                      'group flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl border text-xs transition-all cursor-pointer',
                      isSelected
                        ? 'bg-primary/15 border-primary/60 text-foreground font-bold'
                        : 'bg-background/50 border-border/50 text-muted-foreground hover:text-foreground'
                    )}
                  >
                    <span className={cn('truncate', !block.visible && 'line-through opacity-50')}>
                      {index + 1}. {block.label}
                    </span>

                    <div className="flex items-center gap-0.5 shrink-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          moveBlock(block.id, -1);
                        }}
                        disabled={index === 0}
                        className="p-1 rounded hover:bg-muted disabled:opacity-30 cursor-pointer"
                        title="Move Up"
                      >
                        <ArrowUp className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          moveBlock(block.id, 1);
                        }}
                        disabled={index === blocks.length - 1}
                        className="p-1 rounded hover:bg-muted disabled:opacity-30 cursor-pointer"
                        title="Move Down"
                      >
                        <ArrowDown className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setBlocks((prev) =>
                            prev.map((b) =>
                              b.id === block.id ? { ...b, visible: !b.visible } : b
                            )
                          );
                          playUiSound('click');
                        }}
                        className="p-1 rounded hover:bg-muted cursor-pointer"
                        title="Toggle Visibility"
                      >
                        {block.visible ? (
                          <Eye className="w-3 h-3" />
                        ) : (
                          <EyeOff className="w-3 h-3 text-amber-500" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteBlock(block.id);
                        }}
                        className="p-1 rounded hover:bg-rose-500/20 hover:text-rose-500 cursor-pointer"
                        title="Remove Block"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
              {blocks.length === 0 && (
                <div className="text-center py-6 text-xs text-muted-foreground">
                  Canvas is empty. Add a section block above!
                </div>
              )}
            </div>
          </div>
        </div>

        {/* CENTER WORKSPACE: Live Interactive Canvas */}
        <div className="lg:col-span-6 space-y-3">
          {/* Viewport Bar */}
          <div className="flex items-center justify-between px-4 py-2.5 rounded-2xl border border-border/70 bg-card/75 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
              <LayoutGrid className="w-4 h-4 text-primary" />
              <span>Live Interactive Preview</span>
            </div>

            <div className="flex items-center gap-1 bg-muted/60 p-1 rounded-xl border border-border/50">
              {[
                { id: 'desktop' as const, icon: Monitor, label: 'Desktop' },
                { id: 'tablet' as const, icon: Tablet, label: 'Tablet' },
                { id: 'mobile' as const, icon: Smartphone, label: 'Mobile' },
              ].map((dev) => {
                const Icon = dev.icon;
                return (
                  <button
                    key={dev.id}
                    type="button"
                    onClick={() => {
                      setViewport(dev.id);
                      playUiSound('click');
                    }}
                    className={cn(
                      'px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1 transition-all cursor-pointer',
                      viewport === dev.id
                        ? 'bg-background text-foreground shadow-sm border border-border'
                        : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{dev.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Responsive Canvas Frame */}
          <div className="rounded-2xl border border-border/70 bg-muted/20 p-3 sm:p-5 min-h-[540px] flex justify-center overflow-x-auto">
            <motion.div
              layout
              transition={transitions.springGentle}
              className={cn(
                'w-full space-y-5 transition-all',
                viewport === 'desktop' && 'max-w-full',
                viewport === 'tablet' && 'max-w-[600px]',
                viewport === 'mobile' && 'max-w-[360px]'
              )}
            >
              {blocks.map((block) => (
                <BentoBlockRenderer
                  key={block.id}
                  block={block}
                  compact={viewport === 'mobile'}
                  selected={selectedBlock?.id === block.id}
                  onSelect={() => {
                    setSelectedId(block.id);
                    playUiSound('click');
                  }}
                  onActionClick={(b) => {
                    toast({
                      title: `Triggered "${b.ctaText}"`,
                      description: `Interactive preview inside ${b.label}`,
                      type: 'info',
                    });
                    playUiSound('pop');
                  }}
                />
              ))}

              {blocks.filter((b) => b.visible).length === 0 && (
                <div className="rounded-2xl border border-dashed border-border p-12 text-center space-y-3">
                  <Sparkles className="w-8 h-8 text-primary mx-auto opacity-80" />
                  <h3 className="font-bold text-sm">No Visible Blocks</h3>
                  <p className="text-xs text-muted-foreground">
                    Add a section from the left panel or choose a blueprint preset above.
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </div>

        {/* RIGHT SIDEBAR: Live Property Inspector */}
        <div className="lg:col-span-3 space-y-4">
          <div className="rounded-2xl border border-border/70 bg-card/75 backdrop-blur-xl p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-border/50 pb-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-primary" />
                Block Inspector
              </h2>
              {selectedBlock && (
                <Badge variant="outline" className="text-[10px] uppercase">
                  {selectedBlock.type}
                </Badge>
              )}
            </div>

            {selectedBlock ? (
              <div className="space-y-3.5">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-muted-foreground">
                    Badge Label
                  </label>
                  <Input
                    value={selectedBlock.badge}
                    onChange={(e) => updateSelected({ badge: e.target.value })}
                    className="h-8 text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-muted-foreground">
                    Heading Title
                  </label>
                  <Input
                    value={selectedBlock.title}
                    onChange={(e) => updateSelected({ title: e.target.value })}
                    className="h-8 text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-muted-foreground">
                    Subtitle Copy
                  </label>
                  <textarea
                    value={selectedBlock.subtitle}
                    onChange={(e) => updateSelected({ subtitle: e.target.value })}
                    rows={3}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-xs ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-muted-foreground">
                    Primary CTA Label
                  </label>
                  <Input
                    value={selectedBlock.ctaText}
                    onChange={(e) => updateSelected({ ctaText: e.target.value })}
                    className="h-8 text-xs"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold text-muted-foreground">
                    Surface Shader Style
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(['glass', 'aurora', 'neon', 'minimal'] as StudioBlockSurface[]).map(
                      (surface) => (
                        <button
                          key={surface}
                          type="button"
                          onClick={() => {
                            updateSelected({ surface });
                            playUiSound('click');
                          }}
                          className={cn(
                            'px-2.5 py-1.5 rounded-lg border text-xs font-semibold capitalize transition-all cursor-pointer',
                            selectedBlock.surface === surface
                              ? 'bg-primary text-primary-foreground border-primary'
                              : 'bg-background/60 border-border hover:border-primary/40'
                          )}
                        >
                          {surface}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-border/50">
                  <div>
                    <div className="text-xs font-semibold">Border Beam FX</div>
                    <div className="text-[10px] text-muted-foreground">
                      Animated conic perimeter ray
                    </div>
                  </div>
                  <Switch
                    checked={selectedBlock.withBeam}
                    onCheckedChange={(checked) => {
                      updateSelected({ withBeam: checked });
                      playUiSound('pop');
                    }}
                  />
                </div>

                <div className="pt-2 flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => duplicateBlock(selectedBlock.id)}
                    className="flex-1 text-xs"
                  >
                    <Copy className="w-3.5 h-3.5 mr-1" />
                    Duplicate
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteBlock(selectedBlock.id)}
                    className="text-xs text-rose-500 hover:text-rose-500 hover:bg-rose-500/10"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            ) : (
              <p className="text-xs text-muted-foreground py-4 text-center">
                Select any block on the canvas to customize its props.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Export TSX Code Overlay Modal */}
      <AnimatePresence>
        {showCodeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowCodeModal(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={transitions.springSnappy}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-2xl border border-border bg-card shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-border/60 bg-muted/30">
                <div className="flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-primary" />
                  <span className="font-bold text-sm">Generated Production React TSX</span>
                  <Badge variant="glow" className="text-[10px]">
                    {blocks.filter((b) => b.visible).length} Sections
                  </Badge>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCodeModal(false)}
                  className="p-1.5 rounded-lg hover:bg-muted cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 space-y-4">
                <pre className="rounded-xl bg-zinc-950 text-zinc-100 p-4 text-xs font-mono overflow-auto max-h-[420px] border border-white/10 leading-relaxed">
                  {generatedTsx}
                </pre>

                <div className="flex flex-wrap items-center justify-end gap-2">
                  <Button variant="outline" size="sm" onClick={handleDownloadTsx}>
                    <Download className="w-3.5 h-3.5 mr-1.5" />
                    Download .tsx
                  </Button>
                  <Button variant="glow" size="sm" onClick={handleCopyTsx}>
                    {copiedTsx ? (
                      <>
                        <Check className="w-3.5 h-3.5 mr-1.5 text-emerald-400" />
                        Copied TSX!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 mr-1.5" />
                        Copy Full TSX Code
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
