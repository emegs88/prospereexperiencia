import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Building2, TrendingUp, Users, DollarSign, Home } from "lucide-react";

export default function ConsorciosHubPage() {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="relative w-20 h-20">
              <Image
                src="/logos/IMG_6474.PNG"
                alt="Prospere Consórcios"
                fill
                className="object-contain"
                priority
                sizes="80px"
              />
            </div>
            <h1 className="text-5xl font-bold">Prospere Consórcios</h1>
          </div>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Núcleo do projeto. Fechamento de negócios, captação de investidores e grandes cotas
          </p>
        </div>

        {/* Pitch */}
        <Card className="bg-gray-900 border-gray-800 mb-12">
          <CardHeader>
            <CardTitle>Sobre Prospere Consórcios</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-300">
            <p>
              O Camarote Prospere serve como ambiente ideal para fechamento de negócios de consórcios, 
              captação de investidores de alto padrão e venda de grandes cotas. O ambiente exclusivo 
              facilita a construção de relacionamentos duradouros com clientes premium.
            </p>
            <p>
              Com acesso privilegiado a eventos de alta visibilidade, oferecemos uma experiência 
              diferenciada que gera valor real para nossos parceiros e investidores.
            </p>
          </CardContent>
        </Card>

        {/* Produtos */}
        <Card className="bg-gray-900 border-gray-800 mb-12">
          <CardHeader>
            <CardTitle>Produtos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 bg-prospere-black rounded-lg border border-gray-800">
                <Home className="h-8 w-8 text-prospere-red mb-4" />
                <h3 className="font-semibold mb-2">Consórcio de Imóveis</h3>
                <p className="text-sm text-gray-400">
                  Parcelas a partir de R$ 500/mês com acesso a imóveis premium
                </p>
              </div>
              <div className="p-6 bg-prospere-black rounded-lg border border-gray-800">
                <TrendingUp className="h-8 w-8 text-prospere-red mb-4" />
                <h3 className="font-semibold mb-2">Consórcio de Investimento</h3>
                <p className="text-sm text-gray-400">
                  Oportunidades de investimento com retorno garantido
                </p>
              </div>
              <div className="p-6 bg-prospere-black rounded-lg border border-gray-800">
                <DollarSign className="h-8 w-8 text-prospere-red mb-4" />
                <h3 className="font-semibold mb-2">Grandes Cotas</h3>
                <p className="text-sm text-gray-400">
                  Cotas premium para investidores de alto padrão
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Formulário */}
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle>Quero uma Simulação</CardTitle>
            <CardDescription>Preencha o formulário e nossa equipe entrará em contato</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name">Nome Completo</Label>
                  <Input id="name" className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="email">E-mail</Label>
                  <Input id="email" type="email" className="mt-1" />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="phone">Telefone</Label>
                  <Input id="phone" type="tel" className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="product">Interesse em:</Label>
                  <select
                    id="product"
                    className="flex h-10 w-full rounded-md border border-gray-300 bg-background px-3 py-2 text-sm mt-1"
                  >
                    <option value="imoveis">Consórcio de Imóveis</option>
                    <option value="investimento">Consórcio de Investimento</option>
                    <option value="cotas">Grandes Cotas</option>
                  </select>
                </div>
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
                Solicitar Simulação
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
