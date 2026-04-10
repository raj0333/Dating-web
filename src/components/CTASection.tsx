import { Button } from "@/components/ui/button";
import { ArrowRight, Heart } from "lucide-react";

const CTASection = () => {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-accent/5" />
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-accent/10 blur-3xl" />

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-accent/15 flex items-center justify-center mb-6">
          <Heart className="w-8 h-8 text-accent" />
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
          Ready to Strengthen Your Relationship?
        </h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
          Join 50,000+ couples who have discovered deeper understanding and connection through AKKANO.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="hero" size="lg" className="text-base rounded-xl px-10">
            Start Free Assessment
            <ArrowRight className="w-5 h-5 ml-1" />
          </Button>
          <Button variant="hero-outline" size="lg" className="text-base rounded-xl px-10">
            Upload Your Report
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
