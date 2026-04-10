import { Upload, Cpu, FileCheck, TrendingUp } from "lucide-react";

const steps = [
  {
    icon: Upload,
    step: "01",
    title: "Upload Your Report",
    description: "Upload your StrongStrength assessment report or take our built-in compatibility quiz.",
  },
  {
    icon: Cpu,
    step: "02",
    title: "AI Analysis",
    description: "Our AI engine analyzes your results across 16+ relationship dimensions and patterns.",
  },
  {
    icon: FileCheck,
    step: "03",
    title: "Get Detailed Insights",
    description: "Receive a comprehensive 16-page report with scores, complementarities, and conflict zones.",
  },
  {
    icon: TrendingUp,
    step: "04",
    title: "Grow Together",
    description: "Follow your personalized growth roadmap and chat with our AI for ongoing guidance.",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="section-padding bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent mb-3">Process</p>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground text-lg">
            Four simple steps to unlock deeper relationship understanding.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.step} className="relative text-center group">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] border-t-2 border-dashed border-primary/30" />
              )}
              <div className="relative z-10 w-20 h-20 mx-auto rounded-2xl bg-primary/15 flex items-center justify-center mb-5 group-hover:bg-primary/25 transition-all duration-300 group-hover:scale-110">
                <step.icon className="w-8 h-8 text-accent" />
              </div>
              <p className="text-xs font-bold text-primary/60 uppercase tracking-widest mb-2">Step {step.step}</p>
              <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
