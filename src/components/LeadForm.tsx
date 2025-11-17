import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

const formSchema = z.object({
  fullName: z.string().trim().min(3, "Nome completo deve ter pelo menos 3 caracteres").max(100, "Nome muito longo"),
  email: z.string().trim().email("E-mail inválido").max(255, "E-mail muito longo"),
  phone: z.string().trim().min(10, "Telefone inválido").max(15, "Telefone inválido"),
  cep: z.string().trim().min(8, "CEP inválido").max(9, "CEP inválido"),
  interest: z.enum(["veiculo", "imovel"], {
    required_error: "Selecione o bem de interesse",
  }),
  income: z.string().min(1, "Selecione a faixa de renda"),
});

type FormData = z.infer<typeof formSchema>;

export const LeadForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset,
    watch,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    
    try {
      const { error } = await supabase.functions.invoke('send-lead-email', {
        body: data
      });

      if (error) throw error;
      
      console.log("Lead capturado:", data);
      
      toast({
        title: "Cadastro realizado com sucesso! 🎉",
        description: "Em breve nossa equipe entrará em contato com você.",
      });
      
      reset();
    } catch (error) {
      console.error("Erro ao enviar:", error);
      toast({
        title: "Erro ao enviar formulário",
        description: "Por favor, tente novamente.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="form-section" className="py-20 bg-gradient-to-b from-background to-secondary">
      <div className="container px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Garanta Sua Vaga
            </h2>
            <p className="text-xl text-muted-foreground">
              Preencha o formulário e aproveite as condições especiais
            </p>
          </div>
          
          <Card className="p-8 shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-150">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="fullName">Nome Completo *</Label>
                <Input
                  id="fullName"
                  placeholder="Digite seu nome completo"
                  {...register("fullName")}
                  className={errors.fullName ? "border-destructive" : ""}
                />
                {errors.fullName && (
                  <p className="text-sm text-destructive">{errors.fullName.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">E-mail *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  {...register("email")}
                  className={errors.email ? "border-destructive" : ""}
                />
                {errors.email && (
                  <p className="text-sm text-destructive">{errors.email.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Telefone *</Label>
                <Input
                  id="phone"
                  placeholder="(00) 00000-0000"
                  {...register("phone")}
                  className={errors.phone ? "border-destructive" : ""}
                />
                {errors.phone && (
                  <p className="text-sm text-destructive">{errors.phone.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="cep">CEP *</Label>
                <Input
                  id="cep"
                  placeholder="00000-000"
                  {...register("cep")}
                  className={errors.cep ? "border-destructive" : ""}
                />
                {errors.cep && (
                  <p className="text-sm text-destructive">{errors.cep.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="interest">Bem de Interesse *</Label>
                <Select
                  onValueChange={(value) => setValue("interest", value as "veiculo" | "imovel")}
                  value={watch("interest")}
                >
                  <SelectTrigger className={errors.interest ? "border-destructive" : ""}>
                    <SelectValue placeholder="Selecione o bem" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="veiculo">Veículo</SelectItem>
                    <SelectItem value="imovel">Imóvel</SelectItem>
                  </SelectContent>
                </Select>
                {errors.interest && (
                  <p className="text-sm text-destructive">{errors.interest.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="income">Renda Familiar *</Label>
                <Select
                  onValueChange={(value) => setValue("income", value)}
                  value={watch("income")}
                >
                  <SelectTrigger className={errors.income ? "border-destructive" : ""}>
                    <SelectValue placeholder="Selecione a faixa" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ate-2000">Até R$ 2.000</SelectItem>
                    <SelectItem value="2000-5000">R$ 2.000 - R$ 5.000</SelectItem>
                    <SelectItem value="5000-10000">R$ 5.000 - R$ 10.000</SelectItem>
                    <SelectItem value="acima-10000">Acima de R$ 10.000</SelectItem>
                  </SelectContent>
                </Select>
                {errors.income && (
                  <p className="text-sm text-destructive">{errors.income.message}</p>
                )}
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg py-6 h-auto transition-all duration-300 hover:scale-105"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  "Quero Aproveitar a Promoção"
                )}
              </Button>

              <p className="text-sm text-muted-foreground text-center">
                * Todos os campos são obrigatórios
              </p>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
};
