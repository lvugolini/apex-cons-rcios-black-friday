import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles } from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";

export const Hero = () => {
  const scrollToForm = () => {
    document.getElementById('form-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBanner})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black/90 via-brand-black/80 to-primary/90" />
      </div>
      
      <div className="container relative z-10 px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <Badge variant="secondary" className="mx-auto px-6 py-2 text-base font-semibold bg-yellow-400 text-brand-black hover:bg-yellow-300 border-none">
            <Sparkles className="w-4 h-4 mr-2 inline" />
            BLACK FRIDAY CONSÓRCIO
          </Badge>
          
          <h1 className="text-5xl md:text-7xl font-bold text-brand-white leading-tight">
            Taxas Reduzidas para
            <span className="block text-yellow-400 mt-2">Realizar Seus Sonhos</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-brand-white/90 max-w-2xl mx-auto leading-relaxed">
            Aproveite condições especiais da EMBRACON + Cashback da 2ª parcela pela APEX Investimentos
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto pt-8">
            <div className="bg-brand-white/10 backdrop-blur-sm border border-brand-white/20 rounded-xl p-6 text-brand-white">
              <h3 className="text-2xl font-bold mb-2">Veículos</h3>
              <p className="text-yellow-400 text-4xl font-bold mb-2">11%</p>
              <p className="text-brand-white/80">até 60 meses</p>
              <p className="text-sm text-brand-white/60 mt-2">Taxa normal: 13%</p>
            </div>
            
            <div className="bg-brand-white/10 backdrop-blur-sm border border-brand-white/20 rounded-xl p-6 text-brand-white">
              <h3 className="text-2xl font-bold mb-2">Imóveis</h3>
              <p className="text-yellow-400 text-4xl font-bold mb-2">15%</p>
              <p className="text-brand-white/80">até 150 meses</p>
              <p className="text-sm text-brand-white/60 mt-2">Taxa normal: 18%</p>
            </div>
          </div>
          
          <Button 
            size="lg" 
            onClick={scrollToForm}
            className="bg-yellow-400 text-brand-black hover:bg-yellow-300 font-bold text-lg px-12 py-6 h-auto rounded-full transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Quero Aproveitar a Promoção
          </Button>
        </div>
      </div>
    </section>
  );
};
