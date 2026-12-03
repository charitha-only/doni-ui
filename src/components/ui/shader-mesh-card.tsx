import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Layers } from 'lucide-react';
import { cn, transitions } from '@/lib/utils';
import { Badge } from './badge';

export type ShaderMeshVariant = 'aurora' | 'cyber' | 'prism' | 'obsidian';

export interface ShaderMeshCardProps {
  title?: string;
  subtitle?: string;
  badge?: string;
  variant?: ShaderMeshVariant;
  interactive?: boolean;
  className?: string;
  children?: React.ReactNode;
  footer?: React.ReactNode;
}

const VARIANT_GRADIENTS: Record<ShaderMeshVariant, string> = {
  aurora:
    'radial-gradient(circle at 20% 20%, rgba(16, 185, 129, 0.32), transparent 52%), radial-gradient(circle at 80% 30%, rgba(6, 182, 212, 0.34), transparent 52%), radial-gradient(circle at 50% 85%, rgba(139, 92, 246, 0.28), transparent 55%)',
  cyber:
    'radial-gradient(circle at 15% 25%, rgba(236, 72, 153, 0.34), transparent 50%), radial-gradient(circle at 85% 20%, rgba(6, 182, 212, 0.36), transparent 50%), radial-gradient(circle at 50% 90%, rgba(59, 130, 246, 0.3), transparent 55%)',
  prism:
    'radial-gradient(circle at 25% 15%, rgba(245, 158, 11, 0.32), transparent 50%), radial-gradient(circle at 80% 75%, rgba(168, 85, 247, 0.35), transparent 52%), radial-gradient(circle at 15% 80%, rgba(14, 165, 233, 0.3), transparent 50%)',
  obsidian:
    'radial-gradient(circle at 30% 20%, hsl(var(--primary) / 0.32), transparent 55%), radial-gradient(circle at 75% 80%, hsl(var(--primary) / 0.2), transparent 55%)',
};

export const ShaderMeshCard: React.FC<ShaderMeshCardProps> = ({
  title = 'Aurora Shader Mesh',
  subtitle = 'Real-time cursor light refraction with multi-layered chromatic dispersion.',
  badge = 'v3.0 Shader',
  variant = 'aurora',
  interactive = true,
  className,
  children,
  footer,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState({ x: 50, y: 50, rx: 0, ry: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    const ry = ((xPct - 50) / 50) * 8;
    const rx = -((yPct - 50) / 50) * 8;
    setPointer({ x: xPct, y: yPct, rx, ry, active: true });
  };

  const handleMouseLeave = () => {
    setPointer({ x: 50, y: 50, rx: 0, ry: 0, active: false });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: pointer.rx,
        rotateY: pointer.ry,
      }}
      transition={transitions.springSnappy}
      style={{ transformPerspective: 1100 }}
      className={cn(
        'relative group rounded-2xl border border-border/70 bg-card/85 backdrop-blur-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300',
        className
      )}
    >
      {/* Animated Shader Mesh Backdrop */}
      <div
        className="absolute inset-0 pointer-events-none opacity-85 transition-opacity duration-500"
        style={{ backgroundImage: VARIANT_GRADIENTS[variant] }}
      />

      {/* Dynamic Cursor Specular Beam */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: pointer.active ? 1 : 0.35,
          background: `radial-gradient(360px circle at ${pointer.x}% ${pointer.y}%, hsl(var(--primary) / 0.24), transparent 65%)`,
        }}
      />

      {/* Subtle Noise / Grid Micro-Overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Chromatic Edge Highlight */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none border border-white/10 group-hover:border-primary/40 transition-colors"
      />

      <div className="relative z-10 p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="glow" className="text-[11px] font-bold">
            <Sparkles className="w-3 h-3 mr-1" />
            {badge}
          </Badge>
          <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-muted-foreground bg-background/50 px-2 py-0.5 rounded-full border border-border/60">
            <Layers className="w-3 h-3 text-primary" />
            {variant}
          </span>
        </div>

        <div>
          <h3 className="text-lg font-extrabold tracking-tight text-foreground">{title}</h3>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
            {subtitle}
          </p>
        </div>

        {children && <div className="mt-1">{children}</div>}

        {footer && (
          <div className="pt-3 mt-1 border-t border-border/50 flex items-center justify-between gap-2">
            {footer}
          </div>
        )}
      </div>
    </motion.div>
  );
};
