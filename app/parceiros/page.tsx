import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Check, Star, Crown, Award } from "lucide-react";

export default function ParceirosPage() {
  const tiers = [
    {
      name: "Cota Master",
      icon: Crown,
      price: "R$ 120.000/ano",
      features: [
        "Presença em 24 eventos/ano",
        "Exposição em conteúdo Prospere",
        "2 eventos dedicados",
        "Acesso prioritário a experiências",
        "Relatórios mensais",
        "Concierge dedicado",
      ],
      color: "text-yellow-400",
    },
    {
      name: "Cota Premium",
      icon: Star,
      price: "R$ 65.000/ano",
      features: [
        "Presença em 12 eventos/ano",
        "Exposição em conteúdo",
        "1 evento dedicado",
        "Acesso a experiências",
        "Relatórios trimestrais",
      ],
      color: "text-blue-400",
    },
    {
      name: "Cota Apoiador",
      icon: Award,
      price: "R$ 35.000/ano",
      features: [
        "Presença em 6 eventos/ano",
        "Menção em conteúdo",
        "Acesso a experiências",
        "Relatórios semestrais",
      ],
      color: "text-gray-400",
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">Parceiros & Cotas</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Junte-se ao ecossistema Prospere e tenha acesso exclusivo ao Camarote Premium
          </p>
        </div>

        {/* Por que ser parceiro */}
        <Card className="bg-gray-900 border-gray-800 mb-16">
          <CardHeader>
            <CardTitle className="text-3xl mb-4">Por que ser parceiro?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-300">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-4 bg-prospere-black rounded-lg border border-gray-800">
                <h3 className="font-semibold mb-2 text-white">Networking Premium</h3>
                <p className="text-sm">
                  Acesso a eventos de alta visibilidade com público de alto poder aquisitivo
                </p>
              </div>
              <div className="p-4 bg-prospere-black rounded-lg border border-gray-800">
                <h3 className="font-semibold mb-2 text-white">Exposição de Marca</h3>
                <p className="text-sm">
                  Visibilidade em conteúdo Prospere e eventos dedicados à sua marca
                </p>
              </div>
              <div className="p-4 bg-prospere-black rounded-lg border border-gray-800">
                <h3 className="font-semibold mb-2 text-white">ROI Comprovado</h3>
                <p className="text-sm">
                  Oportunidades de negócios e fechamento através do relacionamento premium
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Planos */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {tiers.map((tier, index) => (
            <Card
              key={index}
              className={`bg-gray-900 border-gray-800 ${index === 0 ? "border-prospere-red" : ""}`}
            >
              <CardHeader>
                <div className="flex items-center gap-3 mb-4">
                  <tier.icon className={`h-8 w-8 ${tier.color}`} />
                  <CardTitle>{tier.name}</CardTitle>
                </div>
                <div className="text-3xl font-bold text-prospere-red mb-2">{tier.price}</div>
                <CardDescription>Contrato anual</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-prospere-red mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full" variant={index === 0 ? "default" : "outline"}>
                  Quero ser {tier.name}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Formulário de Interesse */}
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle>Formulário de Interesse</CardTitle>
            <CardDescription>
              Preencha o formulário e nossa equipe entrará em contato
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name">Nome Completo</Label>
                  <Input id="name" className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="company">Empresa</Label>
                  <Input id="company" className="mt-1" />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="email">E-mail</Label>
                  <Input id="email" type="email" className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="phone">Telefone</Label>
                  <Input id="phone" type="tel" className="mt-1" />
                </div>
              </div>
              <div>
                <Label htmlFor="tier">Interesse em:</Label>
                <select
                  id="tier"
                  className="flex h-10 w-full rounded-md border border-gray-300 bg-background px-3 py-2 text-sm mt-1"
                >
                  <option value="master">Cota Master</option>
                  <option value="premium">Cota Premium</option>
                  <option value="apoiador">Cota Apoiador</option>
                </select>
              </div>
              <div>
                <Label htmlFor="message">Mensagem (opcional)</Label>
                <textarea
                  id="message"
                  rows={4}
                  className="flex w-full rounded-md border border-gray-300 bg-background px-3 py-2 text-sm mt-1"
                />
              </div>
              <Button type="submit" className="w-full">
                Enviar Interesse
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
