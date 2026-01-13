import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trophy, Target, Users, Sparkles } from "lucide-react";

export default function EsportesHubPage() {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="relative w-20 h-20">
              <Image
                src="/logos/IMG_DE36DDAFF003-1.jpeg"
                alt="Prospere Esportes"
                fill
                className="object-contain"
                priority
                sizes="80px"
              />
            </div>
            <h1 className="text-5xl font-bold">Prospere Esportes</h1>
          </div>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Ativação de marca, network com atletas e oportunidades de patrocínio esportivo
          </p>
        </div>

        {/* Pitch */}
        <Card className="bg-gray-900 border-gray-800 mb-12">
          <CardHeader>
            <CardTitle>Sobre Prospere Esportes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-300">
            <p>
              O Camarote Prospere serve como ambiente ideal para ativação de marca, networking com 
              atletas, agentes esportivos e desenvolvimento de oportunidades de patrocínio esportivo.
            </p>
            <p>
              Através de eventos dedicados e relacionamento premium, conectamos marcas, atletas e 
              oportunidades de patrocínio de alto impacto.
            </p>
          </CardContent>
        </Card>

        {/* Serviços */}
        <Card className="bg-gray-900 border-gray-800 mb-12">
          <CardHeader>
            <CardTitle>Serviços</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 bg-prospere-black rounded-lg border border-gray-800">
                <Sparkles className="h-8 w-8 text-prospere-red mb-4" />
                <h3 className="font-semibold mb-2">Ativação de Marca</h3>
                <p className="text-sm text-gray-400">
                  Ativações esportivas premium com alto impacto de marca
                </p>
              </div>
              <div className="p-6 bg-prospere-black rounded-lg border border-gray-800">
                <Users className="h-8 w-8 text-prospere-red mb-4" />
                <h3 className="font-semibold mb-2">Network Atletas</h3>
                <p className="text-sm text-gray-400">
                  Encontros exclusivos com atletas e agentes esportivos
                </p>
              </div>
              <div className="p-6 bg-prospere-black rounded-lg border border-gray-800">
                <Target className="h-8 w-8 text-prospere-red mb-4" />
                <h3 className="font-semibold mb-2">Patrocínios</h3>
                <p className="text-sm text-gray-400">
                  Oportunidades de patrocínio esportivo de alto valor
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
              Atletas, agentes ou empresas interessadas em patrocínio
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
                    <option value="atleta">Atleta</option>
                    <option value="agente">Agente Esportivo</option>
                    <option value="empresa">Empresa (Patrocínio)</option>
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
