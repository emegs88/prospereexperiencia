import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building2, Home, Trophy, Calendar, DollarSign, FileText, MapPin, Users } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function ProjetoPage() {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">O Projeto</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Camarote Prospere no Allianz Parque: uma plataforma estratégica de negócios e networking premium
          </p>
        </div>

        {/* O que é */}
        <section className="mb-20">
          <Card className="bg-gray-900 border-gray-800">
            <CardHeader>
              <CardTitle className="text-3xl mb-4">O que é o Camarote Prospere</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-300">
              <p>
                O Camarote Prospere é um espaço exclusivo localizado no Setor Leste, 3º andar do Allianz Parque, 
                com capacidade para 21 lugares e área de 39m². Mais que um camarote, é uma plataforma estratégica 
                de negócios que conecta empreendedores, investidores e parceiros em experiências únicas.
              </p>
              <div className="grid md:grid-cols-3 gap-4 mt-6">
                <div className="bg-prospere-black p-4 rounded-lg border border-gray-800">
                  <div className="text-prospere-red font-bold text-2xl mb-1">Setor Leste</div>
                  <div className="text-gray-400 text-sm">3º andar</div>
                </div>
                <div className="bg-prospere-black p-4 rounded-lg border border-gray-800">
                  <div className="text-prospere-red font-bold text-2xl mb-1">21 lugares</div>
                  <div className="text-gray-400 text-sm">Capacidade</div>
                </div>
                <div className="bg-prospere-black p-4 rounded-lg border border-gray-800">
                  <div className="text-prospere-red font-bold text-2xl mb-1">39m²</div>
                  <div className="text-gray-400 text-sm">Área total</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Galeria de Imagens do Camarote */}
        <section className="mb-20">
          <Card className="bg-gray-900 border-gray-800">
            <CardHeader>
              <CardTitle className="text-3xl mb-4 flex items-center gap-3">
                <MapPin className="h-8 w-8 text-prospere-red" />
                Galeria do Camarote
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                {/* Mapa do Camarote */}
                <div className="space-y-3">
                  <div className="relative aspect-video bg-prospere-black rounded-lg overflow-hidden border border-gray-800">
                    <Image
                      src="/images/camarote/Sem Título.PNG"
                      alt="Mapa do Camarote Prospere - Localização e Layout"
                      fill
                      className="object-cover rounded-lg"
                    />
                  </div>
                  <div className="bg-prospere-black p-4 rounded-lg border border-gray-800">
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-prospere-red" />
                      Mapa e Localização
                    </h3>
                    <p className="text-sm text-gray-400">
                      Visualize a localização e layout do Camarote Prospere no Allianz Parque
                    </p>
                  </div>
                </div>

                {/* Torcida/Ambiente */}
                <div className="space-y-3">
                  <div className="relative aspect-video bg-prospere-black rounded-lg overflow-hidden border border-gray-800">
                    <Image
                      src="/images/camarote/Imagem 11-01-2026 às 14.32.JPG"
                      alt="Ambiente do Camarote Prospere - Torcida e Experiência"
                      fill
                      className="object-cover rounded-lg"
                    />
                  </div>
                  <div className="bg-prospere-black p-4 rounded-lg border border-gray-800">
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <Users className="h-5 w-5 text-prospere-red" />
                      Ambiente e Experiência
                    </h3>
                    <p className="text-sm text-gray-400">
                      Conheça a atmosfera única do Camarote Prospere durante os eventos
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Por que Allianz Parque */}
        <section className="mb-20">
          <Card className="bg-gray-900 border-gray-800">
            <CardHeader>
              <CardTitle className="text-3xl mb-4">Por que Allianz Parque</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-300">
              <p>
                O Allianz Parque é um dos principais estádios e arenas multiuso do Brasil, sede do Palmeiras 
                e palco de grandes shows e eventos corporativos. Com localização estratégica em São Paulo, 
                oferece visibilidade e prestígio para suas experiências de negócios.
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Garantia de compra de ingressos no Setor Leste</li>
                <li>Infraestrutura premium e serviços de hospitalidade</li>
                <li>Visibilidade em eventos de alto impacto</li>
                <li>Network com público de alta renda</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        {/* Conexões com as unidades */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-center">Conexões com o Ecossistema Prospere</h2>
          <div className="space-y-6">
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Building2 className="h-10 w-10 text-prospere-red" />
                  <div>
                    <CardTitle>Prospere Consórcios</CardTitle>
                    <CardDescription className="text-gray-400">Núcleo do projeto</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="text-gray-300">
                <p className="mb-4">
                  O Camarote Prospere serve como ambiente ideal para fechamento de negócios de consórcios, 
                  captação de investidores de alto padrão e venda de grandes cotas. O ambiente exclusivo 
                  facilita a construção de relacionamentos duradouros com clientes premium.
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Fechamento de negócios de consórcios</li>
                  <li>Captação de investidores</li>
                  <li>Venda de grandes cotas</li>
                  <li>Relacionamento com clientes premium</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Home className="h-10 w-10 text-prospere-red" />
                  <div>
                    <CardTitle>Prospere Imóveis</CardTitle>
                    <CardDescription className="text-gray-400">Captação e parcerias</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="text-gray-300">
                <p className="mb-4">
                  Espaço estratégico para apresentação de lançamentos imobiliários premium, captação de 
                  imóveis para carteira e desenvolvimento de parcerias com proprietários e investidores 
                  do setor.
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Apresentação de lançamentos premium</li>
                  <li>Captação de imóveis</li>
                  <li>Parcerias estratégicas</li>
                  <li>Networking com proprietários e investidores</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Trophy className="h-10 w-10 text-prospere-red" />
                  <div>
                    <CardTitle>Prospere Esportes</CardTitle>
                    <CardDescription className="text-gray-400">Ativação e patrocínio</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="text-gray-300">
                <p className="mb-4">
                  Ambiente ideal para ativação de marca, networking com atletas, agentes esportivos e 
                  desenvolvimento de oportunidades de patrocínio esportivo.
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Ativação de marca</li>
                  <li>Network com atletas e agentes</li>
                  <li>Oportunidades de patrocínio</li>
                  <li>Eventos esportivos exclusivos</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Timeline */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-center">Cronograma do Projeto</h2>
          <div className="space-y-6">
            {[
              { icon: FileText, title: "Aquisição/Locação", description: "Negociação e contratação do espaço" },
              { icon: Calendar, title: "Operação", description: "Estruturação operacional e processos" },
              { icon: Calendar, title: "Agenda", description: "Planejamento anual de eventos" },
              { icon: DollarSign, title: "Monetização", description: "Estruturação de receitas e parcerias" },
              { icon: FileText, title: "Relatórios", description: "Acompanhamento e análise de resultados" },
            ].map((item, index) => (
              <Card key={index} className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-prospere-red/20">
                      <item.icon className="h-6 w-6 text-prospere-red" />
                    </div>
                    <div>
                      <CardTitle>{item.title}</CardTitle>
                      <CardDescription className="text-gray-400">{item.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="text-center">
          <Button size="lg" asChild>
            <Link href="/business-plan">Baixar apresentação em PDF</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
