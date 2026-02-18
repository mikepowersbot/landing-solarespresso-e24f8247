import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import brand from '@/config/brand';
import content from '@/data/content.json';
import {
  Palette,
  Type,
  Box,
  Circle,
  Square,
  Triangle,
  Hexagon,
  Star,
  Heart,
  Zap,
  Shield,
} from 'lucide-react';

export const metadata = {
  title: `Brand Guidelines - ${content.businessName}`,
  description: 'Brand identity and design system',
};

export default function BrandPage() {
  const { aesthetic, colors, visualMotifs, layout, badge, ctaSubtext } = brand;

  return (
    <div className="container mx-auto px-4 py-16 max-w-6xl">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4" style={{ color: 'var(--primary)' }}>
          Brand Guidelines
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          {content.businessName} — {content.tagline}
        </p>
      </div>

      {/* Aesthetic Overview */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2" style={{ color: 'var(--foreground)' }}>
          <Palette className="h-6 w-6" style={{ color: 'var(--primary)' }} />
          Aesthetic Identity
        </h2>
        <Card style={{ borderRadius: visualMotifs?.borderRadius || 'var(--radius)' }}>
          <CardContent className="p-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-2">Theme</h3>
                <p className="text-3xl font-bold mb-4" style={{ color: 'var(--primary)' }}>{aesthetic}</p>
                <p className="text-muted-foreground mb-6">
                  This {aesthetic} visual language defines the look and feel of all brand assets.
                </p>
                {badge && (
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold uppercase tracking-wider mb-2 text-muted-foreground">Hero Badge</h4>
                    <div className="inline-flex items-center">
                      <Badge variant="outline" className="text-base" style={{ borderColor: 'var(--primary)', color: 'var(--primary)' }}>
                        {badge}
                      </Badge>
                    </div>
                  </div>
                )}
                {ctaSubtext && (
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wider mb-2 text-muted-foreground">CTA Subtext</h4>
                    <p className="text-muted-foreground italic">"{ctaSubtext}"</p>
                  </div>
                )}
              </div>
              <div className="flex items-center justify-center">
                {/* Brand motif visualization */}
                <div className="grid grid-cols-3 gap-4 p-8 rounded-xl border-2 border-border/50"
                     style={{ borderColor: 'var(--border) / 0.5', borderRadius: visualMotifs?.borderRadius || 'var(--radius)' }}>
                  {['Box', 'Circle', 'Triangle'].map((shape, i) => {
                    const icons = { Box, Circle, Triangle } as const;
                    const Icon = icons[shape as keyof typeof icons];
                    return (
                      <div key={i} className="flex items-center justify-center h-20 rounded-lg bg-primary/10"
                           style={{ backgroundColor: 'var(--primary) / 0.1' }}>
                        <Icon className="h-8 w-8" style={{ color: 'var(--primary)' }} />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Color Palette */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2" style={{ color: 'var(--foreground)' }}>
          <Palette className="h-6 w-6" style={{ color: 'var(--primary)' }} />
          Color Palette
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries(colors).map(([key, value]) => (
            <Card key={key} style={{ borderRadius: visualMotifs?.borderRadius || 'var(--radius)' }}>
              <CardContent className="p-4">
                <div
                  className="w-full h-24 rounded-lg mb-3 border border-border/50"
                  style={{ backgroundColor: value, borderColor: 'var(--border) / 0.5' }}
                />
                <div className="font-mono text-sm">{key}</div>
                <div className="text-xs text-muted-foreground">{value}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Typography */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2" style={{ color: 'var(--foreground)' }}>
          <Type className="h-6 w-6" style={{ color: 'var(--primary)' }} />
          Typography
        </h2>
        <Card style={{ borderRadius: visualMotifs?.borderRadius || 'var(--radius)' }}>
          <CardContent className="p-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-sm uppercase tracking-wider text-muted-foreground mb-2">Sans-serif</h3>
                <p className="text-2xl" style={{ fontFamily: 'var(--font-geist-sans)' }}>
                  The quick brown fox jumps over the lazy dog. ABCXYZ abcxyz 1234567890
                </p>
              </div>
              <div>
                <h3 className="text-sm uppercase tracking-wider text-muted-foreground mb-2">Monospace</h3>
                <p className="text-xl font-mono" style={{ fontFamily: 'var(--font-geist-mono)' }}>
                  The quick brown fox jumps over the lazy dog. ABCXYZ abcxyz 1234567890
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Layout Patterns */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2" style={{ color: 'var(--foreground)' }}>
          <Box className="h-6 w-6" style={{ color: 'var(--primary)' }} />
          Layout & Components
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          <Card style={{ borderRadius: visualMotifs?.borderRadius || 'var(--radius)' }}>
            <CardContent className="p-8">
              <h3 className="font-semibold mb-4">Hero Style</h3>
              <p className="text-lg mb-2">{layout?.heroStyle || 'centered'}</p>
              <p className="text-muted-foreground text-sm">
                Determines the hero section layout and visual treatment.
              </p>
            </CardContent>
          </Card>
          <Card style={{ borderRadius: visualMotifs?.borderRadius || 'var(--radius)' }}>
            <CardContent className="p-8">
              <h3 className="font-semibold mb-4">Features Layout</h3>
              <p className="text-lg mb-2">{layout?.featuresLayout || 'grid-3'}</p>
              <p className="text-muted-foreground text-sm">
                How features are arranged: grid, alternating, or other.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Visual Motifs */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2" style={{ color: 'var(--foreground)' }}>
          <Star className="h-6 w-6" style={{ color: 'var(--primary)' }} />
          Visual Motifs
        </h2>
        <Card style={{ borderRadius: visualMotifs?.borderRadius || 'var(--radius)' }}>
          <CardContent className="p-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold mb-4">Pattern</h3>
                <p className="text-xl mb-2" style={{ color: 'var(--primary)' }}>{visualMotifs?.pattern || 'none'}</p>
                <p className="text-muted-foreground text-sm">
                  Background pattern motif used sparingly for texture.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Icon Motif</h3>
                <p className="text-xl mb-2" style={{ color: 'var(--primary)' }}>{visualMotifs?.iconMotif || 'default'}</p>
                <p className="text-muted-foreground text-sm">
                  The icon set used throughout the interface.
                </p>
              </div>
            </div>
            {visualMotifs?.gradient && (
              <div className="mt-8">
                <h3 className="font-semibold mb-4">Primary Gradient</h3>
                <div
                  className="w-full h-24 rounded-lg border border-border/50"
                  style={{ background: visualMotifs.gradient, borderColor: 'var(--border) / 0.5' }}
                />
              </div>
            )}
          </CardContent>
        </Card>
      </section>

      {/* Practical Usage */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2" style={{ color: 'var(--foreground)' }}>
          <Shield className="h-6 w-6" style={{ color: 'var(--primary)' }} />
          Usage Guidelines
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          <Card style={{ borderRadius: visualMotifs?.borderRadius || 'var(--radius)' }}>
            <CardContent className="p-8">
              <h3 className="font-semibold mb-4">Do</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <Zap className="h-5 w-5 mt-0.5 shrink-0" style={{ color: 'var(--primary)' }} />
                  <span>Use the {aesthetic} aesthetic language consistently</span>
                </li>
                <li className="flex items-start gap-2">
                  <Zap className="h-5 w-5 mt-0.5 shrink-0" style={{ color: 'var(--primary)' }} />
                  <span>Apply colors from the palette above</span>
                </li>
                <li className="flex items-start gap-2">
                  <Zap className="h-5 w-5 mt-0.5 shrink-0" style={{ color: 'var(--primary)' }} />
                  <span>Respect the {layout?.heroStyle} hero layout structure</span>
                </li>
              </ul>
            </CardContent>
          </Card>
          <Card style={{ borderRadius: visualMotifs?.borderRadius || 'var(--radius)' }}>
            <CardContent className="p-8">
              <h3 className="font-semibold mb-4 text-destructive">Don&apos;t</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <Shield className="h-5 w-5 mt-0.5 shrink-0" style={{ color: 'var(--destructive)' }} />
                  <span>Mix with other brand identities</span>
                </li>
                <li className="flex items-start gap-2">
                  <Shield className="h-5 w-5 mt-0.5 shrink-0" style={{ color: 'var(--destructive)' }} />
                  <span>Introduce colors outside this palette</span>
                </li>
                <li className="flex items-start gap-2">
                  <Shield className="h-5 w-5 mt-0.5 shrink-0" style={{ color: 'var(--destructive)' }} />
                  <span>Break the layout patterns</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Back to home */}
      <div className="text-center py-8">
        <Button asChild size="lg" style={{ backgroundColor: 'var(--primary)', color: 'var(--primary-foreground)' }}>
          <a href="/">Back to {content.businessName}</a>
        </Button>
      </div>
    </div>
  );
}

