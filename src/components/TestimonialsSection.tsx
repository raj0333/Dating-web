import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Priya & Rahul",
    text: "AKKANO helped us understand why we clash on certain topics and gave us tools to communicate better. Our score went from 62 to 85 in 3 months!",
    rating: 5,
    avatar: "PR",
  },
  {
    name: "Sarah & Michael",
    text: "The AI chatbot is incredible. It's like having a relationship therapist available 24/7. The report was eye-opening for both of us.",
    rating: 5,
    avatar: "SM",
  },
  {
    name: "Aisha & David",
    text: "We took the assessment before getting married and it revealed complementarities we didn't know we had. Truly transformative experience.",
    rating: 5,
    avatar: "AD",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent mb-3">Testimonials</p>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-4">
            Couples Love AKKANO
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="glass-card p-6 rounded-2xl">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/15 flex items-center justify-center text-sm font-semibold text-accent">
                  {t.avatar}
                </div>
                <p className="text-sm font-semibold text-foreground">{t.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
