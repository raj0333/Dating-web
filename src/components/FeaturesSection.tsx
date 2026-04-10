import { FileText, MessageCircle, BarChart3, Shield, Users, Sparkles } from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "Upload Reports",
    description: "Upload your StrongStrength reports and get instant AI-powered analysis of your relationship dynamics.",
  },
  {
    icon: MessageCircle,
    title: "AI Chatbot",
    description: "Chat with our AI relationship advisor for personalized insights, guidance, and actionable advice.",
  },
  {
    icon: BarChart3,
    title: "Compatibility Scores",
    description: "Get detailed scores across key areas: communication, emotional connection, conflict resolution & more.",
  },
  {
    icon: Users,
    title: "Complementarities",
    description: "Discover 13+ complementary traits that make your partnership unique and identify growth opportunities.",
  },
  {
    icon: Shield,
    title: "Conflict Zones",
    description: "Identify potential conflict areas early and get strategies to navigate differences constructively.",
  },
  {
    icon: Sparkles,
    title: "Growth Roadmap",
    description: "Receive a personalized growth plan with actionable steps to strengthen your relationship over time.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent mb-3">Features</p>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-4">
            Everything You Need to Understand Your Relationship
          </h2>
          <p className="text-muted-foreground text-lg">
            Powerful tools backed by research to help couples grow together.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="glass-card p-6 rounded-2xl group hover:scale-[1.02] transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/15 flex items-center justify-center mb-4 group-hover:bg-primary/25 transition-colors">
                <feature.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
