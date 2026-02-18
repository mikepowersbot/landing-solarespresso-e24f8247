import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import content from '@/data/content.json';
import brand from '@/config/brand';
import {
  Zap,
  Shield,
  Rocket,
  CheckCircle,
  Star,
  Users,
  Award,
  Clock,
  Lightbulb,
  Target,
  Heart,
  Globe,
  Feather,
  Cpu,
  Wand2,
  Palette,
  Type,
  Box,
  Circle,
  Square,
  Triangle,
  Hexagon,
  Droplet,
} from 'lucide-react';

// Mapping of feature icons based on brand motif
const MOTIF_ICONS = {
  tech: [Cpu, Zap, Rocket, Shield, Globe],
  organic: [Feather, Heart, Target, Droplet],
  playful: [Wand2, Palette, Star, Award],
  geometric: [Box, Circle, Square, Triangle, Hexagon],
  bold: [Zap, Shield, Rocket, CheckCircle, Target],
  default: [Zap, Shield, Rocket, CheckCircle, Target],
};

export default function Home() {
  const { businessName, tagline, description, features, testimonials, cta } = content;
  const motif = brand.visualMotifs?.iconMotif || 'default';
  const featureIcons = MOTIF_ICONS[motif] || MOTIF_ICONS.default;

  // Dynamic stats based on brand - can be customized
  const stats = brand.layout?.stats || [
    { label: 'Projects Completed', value: '10,000+' },
    { label: 'Happy Customers', value: '5,000+' },
    { label: 'Expert Contractors', value: '500+' },
    { label: 'Response Time', value: '< 24h' },
  ];

  // Hero style variations
  const heroStyle = brand.layout?.heroStyle || 'centered';

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero - Configurable */}
      {heroStyle === 'centered' && (
        <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/30">
          {brand.visualMotifs?.pattern === 'dots' && (
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.1)_1px,transparent_1px)] bg-[length:20px_20px] opacity-30" />
          )}
          {brand.visualMotifs?.pattern === 'grid' && (
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.05)_1px,transparent_1px)] bg-[length:40px_40px]" />
          )}
          <div className="container mx-auto px-4 py-24 md:py-32 text-center relative">
            {brand.badge && (
              <Badge variant="outline" className="mb-6 border-primary/30 text-primary" style={{ borderColor: 'var(--primary) / 0.3', color: 'var(--primary)' }}>
                {brand.badge}
              </Badge>
            )}
          <h1 className="text-4xl md:text-7xl font-bold tracking-tight mb-6"
              style={{
                background: brand.visualMotifs?.gradient || 'linear-gradient(to-r, var(--primary), var(--primary))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
            {businessName}
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
            {tagline}
          </p>
          <p className="text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-10 text-muted-foreground">
            {description}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg" style={{ '--tw-shadow-color': 'var(--primary)' } as React.CSSProperties} asChild>
              <a href="#cta">{cta.buttonText}</a>
            </Button>
            <Button size="lg" variant="outline" style={{ borderColor: 'var(--primary)', color: 'var(--primary)' }} asChild>
              <a href="/about">Learn More</a>
            </Button>
          </div>
          </div>
        </section>
      )}

      {heroStyle === 'split-left' && (
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-50" />
          <div className="container mx-auto px-4 py-24 md:py-32">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                {brand.badge && (
                  <Badge variant="outline" className="mb-6 border-primary/30 text-primary" style={{ borderColor: 'var(--primary) / 0.3', color: 'var(--primary)' }}>
                    {brand.badge}
                  </Badge>
                )}
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6" style={{ color: 'var(--foreground)' }}>
                  {businessName}
                </h1>
                <p className="text-xl md:text-2xl text-primary mb-6 font-medium">
                  {tagline}
                </p>
                <p className="text-base md:text-lg leading-relaxed mb-10 text-muted-foreground">
                  {description}
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
                    <a href="#cta">{cta.buttonText}</a>
                  </Button>
                  <Button size="lg" variant="outline" style={{ borderColor: 'var(--primary)', color: 'var(--primary)' }} asChild>
                    <a href="/about">Learn More</a>
                  </Button>
                </div>
              </div>
              <div className="hidden md:block">
                <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary/20 to-primary/5 border border-border/50 flex items-center justify-center"
                     style={{ borderColor: 'var(--border) / 0.5' }}>
                  <div className="text-6xl opacity-20">✦</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {heroStyle === 'fullscreen-image' && (
        <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/80 to-primary/60"
               style={{ background: brand.visualMotifs?.gradient || 'linear-gradient(135deg, var(--primary), var(--primary))' }} />
          <div className="absolute inset-0" style={{
            backgroundImage: brand.visualMotifs?.pattern === 'dots'
              ? 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.1) 1px, transparent 1px)'
              : 'none'
          }} />
          <div className="relative z-10 container mx-auto px-4 text-center text-white">
            <h1 className="text-4xl md:text-8xl font-bold mb-6 tracking-tight drop-shadow-lg">
              {businessName}
            </h1>
            <p className="text-xl md:text-3xl mb-8 max-w-3xl mx-auto font-light">
              {tagline}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90" asChild>
                <a href="#cta">{cta.buttonText}</a>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" asChild>
                <a href="/about">Learn More</a>
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Stats */}
      {stats.length > 0 && (
        <section className="border-y border-border/50 bg-muted/20" style={{ borderColor: 'var(--border) / 0.5', backgroundColor: 'var(--muted) / 0.2' }}>
          <div className="container mx-auto px-4 py-12">
            <div className={`grid gap-8 max-w-6xl mx-auto ${
              stats.length === 4 ? 'grid-cols-2 md:grid-cols-4' :
              stats.length === 3 ? 'grid-cols-1 md:grid-cols-3' :
              'grid-cols-2 md:grid-cols-2'
            }`}>
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold mb-1" style={{ color: 'var(--primary)' }}>{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Features */}
      <section id="features" className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: 'var(--foreground)' }}>Why Choose Us?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            We combine innovation, security, and speed to deliver an unmatched experience.
          </p>
        </div>
        <div className={`grid gap-8 max-w-6xl mx-auto ${
          brand.layout?.featuresLayout === 'alternating' ? 'md:grid-cols-2' :
          brand.layout?.featuresLayout === 'carousel' ? 'md:grid-cols-1' :
          'md:grid-cols-3'
        }`}>
          {features.map((feature, idx) => {
            const Icon = featureIcons[idx % featureIcons.length];
            const isAlternating = brand.layout?.featuresLayout === 'alternating' && idx % 2 === 1;
            return (
              <Card key={idx} className="border-border/40 bg-card hover:shadow-lg transition-all group"
                    style={{
                      '--tw-shadow-color': 'var(--primary)',
                      borderRadius: brand.visualMotifs?.borderRadius || 'var(--radius)'
                    } as React.CSSProperties}>
                <CardContent className={`p-8 ${isAlternating ? 'md:order-2' : ''} text-center`}>
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4 group-hover:scale-110 transition-transform"
                       style={{ backgroundColor: 'var(--primary) / 0.1', color: 'var(--primary)' }}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold text-xl mb-3" style={{ color: 'var(--foreground)' }}>{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="bg-muted/30 py-20" style={{ backgroundColor: 'var(--muted) / 0.3' }}>
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: 'var(--foreground)' }}>What People Say</h2>
            <p className="text-muted-foreground">Trusted by thousands of users</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {testimonials.map((testimonial, idx) => (
              <Card key={idx} className="border-border/40 bg-card hover:shadow-md transition-shadow"
                    style={{ borderRadius: brand.visualMotifs?.borderRadius || 'var(--radius)' }}>
                <CardContent className="p-8">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-primary text-primary" style={{ fill: 'var(--primary)', color: 'var(--primary)' }} />
                    ))}
                  </div>
                  <p className="italic mb-6 text-lg leading-relaxed" style={{ color: 'var(--foreground)' }}>“{testimonial.text}”</p>
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full flex items-center justify-center font-bold text-lg text-primary-foreground"
                         style={{
                           background: brand.visualMotifs?.gradient || 'linear-gradient(135deg, var(--primary), var(--secondary))',
                           color: 'var(--primary-foreground)'
                         }}>
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-lg" style={{ color: 'var(--foreground)' }}>{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      {(brand.layout?.showHowItWorks ?? true) && (
        <section className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12" style={{ color: 'var(--foreground)' }}>How It Works</h2>
            <div className="grid md:grid-cols-3 gap-8 relative">
              {['Post your project', 'Get matched', 'Start building'].map((step, idx) => (
                <div key={idx} className="text-center relative">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground text-2xl font-bold mb-4 shadow-lg"
                       style={{
                         background: brand.visualMotifs?.gradient || 'var(--primary)',
                         color: 'var(--primary-foreground)',
                         boxShadow: '0 10px 25px -5px var(--tw-shadow-color)'
                       }}>
                    {idx + 1}
                  </div>
                  <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--foreground)' }}>{step}</h3>
                  <p className="text-muted-foreground">
                    {idx === 0 && 'Describe your needs in minutes.'}
                    {idx === 1 && 'We match you with the best experts.'}
                    {idx === 2 && 'Your project begins immediately.'}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section id="cta" className="relative overflow-hidden text-primary-foreground"
               style={{
                 background: brand.visualMotifs?.gradient || 'linear-gradient(135deg, var(--primary), var(--secondary))',
               }}>
        <div className="absolute inset-0" style={{
          backgroundImage: brand.visualMotifs?.pattern === 'dots'
            ? 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.1) 1px, transparent 1px)'
            : 'none',
          backgroundSize: '30px 30px'
        }} />
        <div className="container mx-auto px-4 py-20 text-center relative">
          <h2 className="text-3xl md:text-5xl font-bold mb-6" style={{ color: 'white' }}>{cta.heading}</h2>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-10 text-white/90">
            {brand.ctaSubtext || 'Join thousands of satisfied customers and take your business to the next level.'}
          </p>
          <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90 shadow-xl" asChild>
            <a href="#">{cta.buttonText}</a>
          </Button>
        </div>
      </section>
    </div>
  );
}
