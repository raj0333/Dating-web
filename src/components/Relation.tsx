import coupleEmbrace from "@/assets/couple-embrace.png";

const Relation = () => {
  return (
    <section className="relative w-full h-[500px] md:h-[600px] overflow-hidden">
  
<img src={coupleEmbrace} 
     className="absolute inset-0 w-full h-full object-cover" />

 
  <div className="absolute inset-0 bg-gradient-to-r from-green-900/80 via-green-800/70 to-green-700/60"></div>

  
  <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex flex-col justify-center">
    
    <div className="grid md:grid-cols-2 gap-10">
      
      
      <div className="fade-up text-white">
        <div className="flex items-start gap-3">
          <div className="text-green-300 text-xl">✔</div>
          <div>
            <h3 className="text-lg md:text-xl font-semibold mb-2">
              From "Blame" to "Understanding"
            </h3>
            <p className="text-sm md:text-base text-gray-200 leading-relaxed">
              You will move from asking "Why are you like that?" to understanding the natural talent traits
            </p>
          </div>
        </div>
      </div>

     
      <div className="fade-up text-white md:text-right">
        <div className="flex items-start md:justify-end gap-3">
          <div className="text-green-300 text-xl">✔</div>
          <div>
            <h3 className="text-lg md:text-xl font-semibold mb-2">
              Emotional Energy Savings:
            </h3>
            <p className="text-sm md:text-base text-gray-200 leading-relaxed">
              You won't waste energy on repetitive arguments because you'll
            </p>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>
  );
};

export default Relation;
