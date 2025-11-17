export const Footer = () => {
  return (
    <footer className="bg-brand-black text-brand-white py-12">
      <div className="container px-4">
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto text-center md:text-left">
          <div>
            <h3 className="text-2xl font-bold mb-4">APEX INVESTIMENTOS LTDA</h3>
            <p className="text-brand-white/70 mb-2">Representante Autorizado EMBRACON</p>
            <p className="text-brand-white/70">Condições especiais de Black Friday</p>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold mb-4">Promoção Válida</h3>
            <p className="text-brand-white/70 mb-2">Taxas reduzidas para novos contratos</p>
            <p className="text-brand-white/70">Cashback da 2ª parcela pela APEX</p>
          </div>
        </div>
        
        <div className="border-t border-brand-white/20 mt-8 pt-8 text-center">
          <p className="text-brand-white/60 text-sm">
            © {new Date().getFullYear()} APEX Investimentos LTDA. Todos os direitos reservados.
          </p>
          <p className="text-brand-white/60 text-xs mt-2">
            Promoção em parceria com EMBRACON. Consulte condições e taxas.
          </p>
        </div>
      </div>
    </footer>
  );
};
