import { useEffect } from "react";


export default function RelationDna() {
  
useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    });

    const elements = document.querySelectorAll(".fade-up");
    elements.forEach((el) => observer.observe(el));

    // cleanup (important)
    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);


  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
  <div className="grid md:grid-cols-2 gap-10 items-center">
    
    
    <div className="fade-up">
      <div className="relative rounded-xl overflow-hidden shadow-lg aspect-video">
        <iframe 
          className="w-full h-full"
          src="https://player.vimeo.com/video/76979871"
          title="Vimeo video"
          frameBorder="0"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen>
        </iframe>
      </div>
    </div>

    {/* RIGHT CONTENT */}
    <div className="fade-up">
      <h2 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight mb-6">
        Your Relationship Has A DNA.<br />
        We Just Mapped It.
      </h2>

      <p className="text-gray-600 mb-6 leading-relaxed">
        Counselling often focuses on what's wrong. We focus on what's right with you.
        We move past 'who is right' and discover how we work best together.
        Our methodology provides a concrete plan for your unique partnership.
      </p>

      <div className="space-y-4 mb-8">
        <div className="flex items-start gap-3">
          <div className="text-green-600 text-xl">✔</div>
          <p><strong>Objective Clarity:</strong> No more guessing.</p>
        </div>
        <div className="flex items-start gap-3">
          <div className="text-green-600 text-xl">✔</div>
          <p><strong>Actionable Tools:</strong> Strategies you can use.</p>
        </div>
        <div className="flex items-start gap-3">
          <div className="text-green-600 text-xl">✔</div>
          <p><strong>Long-term Growth:</strong> Build strong future.</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-4">
        <button className="bg-green-700 text-white px-6 py-3 rounded-full hover:bg-green-800 transition">
          Get Started
        </button>
        <button className="border border-green-700 text-green-700 px-6 py-3 rounded-full hover:bg-green-50 transition">
          How It Works
        </button>
      </div>

      <div className="mt-8">
        <iframe
          className="w-full h-full"
          src="https://player.vimeo.com/video/76979871"
          title="Vimeo video"
          frameBorder="0"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen>
        </iframe>
      </div>
    </div>

  </div>
</section>
  );
};



