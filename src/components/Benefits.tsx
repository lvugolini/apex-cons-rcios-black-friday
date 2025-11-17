import { Gift, TrendingDown, Car, Home } from "lucide-react";
import { Card } from "@/components/ui/card";

const benefits = [
  {
    icon: TrendingDown,
    title: "Taxas Reduzidas",
    description: "Economize com as melhores taxas do mercado para veículos e imóveis",
  },
  {
    icon: Gift,
    title: "Cashback 2ª Parcela",
    description: "A APEX Investimentos devolve o valor da sua segunda parcela",
  },
  {
    icon: Car,
    title: "Consórcio de Veículos",
    description: "11% de taxa para prazos de até 60 meses. Conquiste seu carro novo",
  },
  {
    icon: Home,
    title: "Consórcio de Imóveis",
    description: "15% de taxa para prazos de até 150 meses. Realize o sonho da casa própria",
  },
];

export const Benefits = () => {
  return (
    <section className="py-20 bg-secondary">
      <div className="container px-4">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Vantagens Exclusivas
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Uma parceria poderosa entre APEX Investimentos e EMBRACON
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {benefits.map((benefit, index) => (
            <Card 
              key={index}
              className="p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-2 bg-card border-border animate-in fade-in slide-in-from-bottom-4"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <benefit.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">{benefit.title}</h3>
              <p className="text-muted-foreground">{benefit.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
