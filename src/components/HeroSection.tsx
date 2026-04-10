import { Button } from "@/components/ui/button";
import { ArrowRight, Heart } from "lucide-react";
import couplePhone from "@/assets/couple-phone.png";
import coupleEmbrace from "@/assets/couple-embrace.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16" style={{ background: "var(--hero-gradient)" }}>
      {/* Decorative blobs */}
      <div className="absolute top-20 right-10 w-64 h-64 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-20 left-10 w-48 h-48 rounded-full bg-accent/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fade-in-up space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/15 border border-primary/20">
              <Heart className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-foreground">Relationship Intelligence Platform</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold leading-tight text-foreground">
              Discover Your <br />
              <span className="text-gradient">Relationship</span> <br />
              Strength
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              AKKANO analyzes your unique partnership dynamics, identifies complementary strengths, 
              and reveals growth areas to build a stronger, more fulfilling relationship.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg" className="text-base rounded-xl px-8">
                Start Free Assessment
                <ArrowRight className="w-5 h-5 ml-1" />
              </Button>
              <Button variant="hero-outline" size="lg" className="text-base rounded-xl px-8">
                View Sample Report
              </Button>
            </div>

            <div className="flex items-center gap-6 pt-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-foreground">50K+</p>
                <p className="text-xs text-muted-foreground">Couples Assessed</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div className="text-center">
                <p className="text-2xl font-bold text-foreground">98%</p>
                <p className="text-xs text-muted-foreground">Satisfaction Rate</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div className="text-center">
                <p className="text-2xl font-bold text-foreground">16</p>
                <p className="text-xs text-muted-foreground">Page Reports</p>
              </div>
            </div>
          </div>

          {/* Right Images */}
          <div className="relative hidden lg:flex justify-center items-center">
            <div className="relative">
              <div className="absolute -inset-4 green-blob opacity-60 animate-float" />
              <img
                src={couplePhone}
                alt="Happy couple exploring together"
                className="relative z-10 w-80 h-auto object-contain drop-shadow-2xl"
              />
            </div>
            <div className="absolute -bottom-8 -left-8">
              <div className="relative">
                <div className="absolute -inset-4 green-blob opacity-50" />
                <img
                  src={coupleEmbrace}
                  alt="Loving couple embracing"
                  className="relative z-10 w-48 h-auto object-contain drop-shadow-xl"
                />
              </div>
            </div>
            {/* Floating Score Card */}
            <div className="absolute top-8 right-0 z-20 glass-card p-4 animate-float" style={{ animationDelay: "1s" }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Compatibility</p>
                  <p className="text-lg font-bold text-accent">78 / 100</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
