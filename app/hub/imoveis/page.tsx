import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Home, MapPin, TrendingUp } from "lucide-react";

export default function ImoveisHubPage() {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="relative w-20 h-20">
              <Image
                src="/logos/IMG_C0378B3FA778-1.jpeg"
                alt="Prospere Imóveis"
                fill
                className="object-contain"
                priority
                sizes="80px"
              />
            </div>
            <h1 className="text-5xl font-bold">Prospere Imóveis</h1>
          </div>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Captação de imóveis premium, lançamentos e parcerias estratégicas
          </p>
        </div>

        {/* Pitch */}
        <Card className="bg-gray-900 border-gray-800 mb-12">
          <CardHeader>
            <CardTitle>Sobre Prospere Imóveis</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-300">
            <p>
              O Camarote Prospere serve como espaço estratégico para apresentação de lançamentos 
              imobiliários premium, captação de imóveis para carteira e desenvolvimento de parcerias 
              com proprietários e investidores do setor.
            </p>
            <p>
              Através de eventos dedicados e networking premium, conectamos proprietários, investidores 
              e oportunidades imobiliárias de alto valor.
            </p>
          </CardContent>
        </Card>

        {/* Serviços */}
        <Card className="bg-gray-900 border-gray-800 mb-12">
          <CardHeader>
            <CardTitle>Serviços</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 bg-prospere-black rounded-lg border border-gray-800">
                <MapPin className="h-8 w-8 text-prospere-red mb-4" />
                <h3 className="font-semibold mb-2">Captação de Imóveis Premium</h3>
                <p className="text-sm text-gray-400">
                  Captamos imóveis de alto valor agregado para nossa carteira exclusiva
                </p>
              </div>
              <div className="p-6 bg-prospere-black rounded-lg border border-gray-800">
                <TrendingUp className="h-8 w-8 text-prospere-red mb-4" />
                <h3 className="font-semibold mb-2">Lançamentos Exclusivos</h3>
                <p className="text-sm text-gray-400">
                  Apresentação de novos empreendimentos premium no Camarote Prospere
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Formulário */}
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle>Formulário de Interesse</CardTitle>
            <CardDescription>
              Seja um proprietário parceiro ou investidor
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
                  <Label htmlFor="type">Tipo:</Label>
                  <select
                    id="type"
                    className="flex h-10 w-full rounded-md border border-gray-300 bg-background px-3 py-2 text-sm mt-1"
                  >
                    <option value="proprietario">Proprietário</option>
                    <option value="investidor">Investidor</option>
                    <option value="parceiro">Parceiro</option>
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
                Enviar Interesse
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
