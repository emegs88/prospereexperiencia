import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Users, Calendar, DollarSign, Building2, Home as HomeIcon, Trophy } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-b from-prospere-black via-gray-900 to-prospere-black overflow-hidden">
        {/* Background gradient effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-prospere-red/5 via-transparent to-prospere-red/5"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(209,15,26,0.1),transparent_70%)]"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
              Camarote <span className="text-prospere-red bg-gradient-to-r from-prospere-red to-red-600 bg-clip-text text-transparent">Prospere</span>
            </h1>
            <div className="h-1 w-24 bg-prospere-red mx-auto mb-6"></div>
            <p className="text-xl md:text-2xl lg:text-3xl text-gray-300 mb-4 font-light">
              Allianz Parque
            </p>
            <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
              Onde grandes negócios encontram grandes experiências.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-10 py-6 hover:scale-105 transition-transform shadow-lg shadow-prospere-red/50" asChild>
                <Link href="/parceiros">Quero ser parceiro</Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-10 py-6 border-gray-700 text-white hover:bg-gray-800 hover:border-gray-600 transition-all" asChild>
                <Link href="/reservas">Reservar experiência</Link>
              </Button>
            </div>
          </div>
        </div>
        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-gray-400 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-prospere-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-lg bg-gray-900/50 hover:bg-gray-900 transition-colors border border-gray-800 hover:border-prospere-red/30">
              <div className="text-4xl md:text-5xl font-bold text-prospere-red mb-2">R$ 45M</div>
              <div className="text-gray-400 text-sm md:text-base">Negócios gerados</div>
            </div>
            <div className="text-center p-6 rounded-lg bg-gray-900/50 hover:bg-gray-900 transition-colors border border-gray-800 hover:border-prospere-red/30">
              <div className="text-4xl md:text-5xl font-bold text-prospere-red mb-2">128</div>
              <div className="text-gray-400 text-sm md:text-base">Parceiros ativos</div>
            </div>
            <div className="text-center p-6 rounded-lg bg-gray-900/50 hover:bg-gray-900 transition-colors border border-gray-800 hover:border-prospere-red/30">
              <div className="text-4xl md:text-5xl font-bold text-prospere-red mb-2">58</div>
              <div className="text-gray-400 text-sm md:text-base">Eventos realizados</div>
            </div>
            <div className="text-center p-6 rounded-lg bg-gray-900/50 hover:bg-gray-900 transition-colors border border-gray-800 hover:border-prospere-red/30">
              <div className="text-4xl md:text-5xl font-bold text-prospere-red mb-2">R$ 12M</div>
              <div className="text-gray-400 text-sm md:text-base">Volume de consórcio</div>
            </div>
          </div>
        </div>
      </section>

      {/* Prospere Units Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Prospere Ecosystem</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Prospere Consórcios */}
            <Card className="bg-gradient-to-br from-gray-900 to-prospere-black border-gray-800 hover:border-prospere-red transition-all duration-300 hover:shadow-lg hover:shadow-prospere-red/20 group">
              <CardHeader>
                <div className="w-14 h-14 rounded-lg bg-prospere-red/10 group-hover:bg-prospere-red/20 flex items-center justify-center mb-4 transition-colors">
                  <Building2 className="h-8 w-8 text-prospere-red" />
                </div>
                <CardTitle className="text-2xl">Prospere Consórcios</CardTitle>
                <CardDescription className="text-gray-400 mt-2">
                  Núcleo do projeto. Fechamento de negócios, captação de investidores e grandes cotas.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full border-gray-700 hover:border-prospere-red hover:bg-prospere-red/10" asChild>
                  <Link href="/hub/consorcios">Saiba mais</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Prospere Imóveis */}
            <Card className="bg-gradient-to-br from-gray-900 to-prospere-black border-gray-800 hover:border-prospere-red transition-all duration-300 hover:shadow-lg hover:shadow-prospere-red/20 group">
              <CardHeader>
                <div className="w-14 h-14 rounded-lg bg-prospere-red/10 group-hover:bg-prospere-red/20 flex items-center justify-center mb-4 transition-colors">
                  <HomeIcon className="h-8 w-8 text-prospere-red" />
                </div>
                <CardTitle className="text-2xl">Prospere Imóveis</CardTitle>
                <CardDescription className="text-gray-400 mt-2">
                  Captação de imóveis premium, parcerias estratégicas e lançamentos exclusivos.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full border-gray-700 hover:border-prospere-red hover:bg-prospere-red/10" asChild>
                  <Link href="/hub/imoveis">Saiba mais</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Prospere Esportes */}
            <Card className="bg-gradient-to-br from-gray-900 to-prospere-black border-gray-800 hover:border-prospere-red transition-all duration-300 hover:shadow-lg hover:shadow-prospere-red/20 group">
              <CardHeader>
                <div className="w-14 h-14 rounded-lg bg-prospere-red/10 group-hover:bg-prospere-red/20 flex items-center justify-center mb-4 transition-colors">
                  <Trophy className="h-8 w-8 text-prospere-red" />
                </div>
                <CardTitle className="text-2xl">Prospere Esportes</CardTitle>
                <CardDescription className="text-gray-400 mt-2">
                  Ativação de marca, network com atletas e oportunidades de patrocínio esportivo.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full border-gray-700 hover:border-prospere-red hover:bg-prospere-red/10" asChild>
                  <Link href="/hub/esportes">Saiba mais</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="py-24 bg-gradient-to-b from-prospere-black via-gray-950 to-gray-900 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(209,15,26,0.05),transparent_50%)]"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Explore
            </h2>
            <div className="h-px w-20 bg-gradient-to-r from-transparent via-prospere-red to-transparent mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link href="/agenda">
              <Card className="bg-gradient-to-br from-gray-900 to-prospere-black border border-gray-800 hover:border-prospere-red/50 transition-all duration-300 cursor-pointer group hover:shadow-xl hover:shadow-prospere-red/20 hover:-translate-y-1 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-prospere-red/20 to-red-900/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Calendar className="h-6 w-6 text-prospere-red" />
                  </div>
                  <CardTitle className="text-xl mb-2 group-hover:text-prospere-red transition-colors">Agenda 2026</CardTitle>
                  <CardDescription className="text-gray-400 text-sm leading-relaxed">
                    Calendário completo de eventos
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>

            <Link href="/reservas">
              <Card className="bg-gradient-to-br from-gray-900 to-prospere-black border border-gray-800 hover:border-prospere-red/50 transition-all duration-300 cursor-pointer group hover:shadow-xl hover:shadow-prospere-red/20 hover:-translate-y-1 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-prospere-red/20 to-red-900/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Users className="h-6 w-6 text-prospere-red" />
                  </div>
                  <CardTitle className="text-xl mb-2 group-hover:text-prospere-red transition-colors">Experiências</CardTitle>
                  <CardDescription className="text-gray-400 text-sm leading-relaxed">
                    Reservas e pacotes premium
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>

            <Link href="/monetizacao">
              <Card className="bg-gradient-to-br from-gray-900 to-prospere-black border border-gray-800 hover:border-prospere-red/50 transition-all duration-300 cursor-pointer group hover:shadow-xl hover:shadow-prospere-red/20 hover:-translate-y-1 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-prospere-red/20 to-red-900/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <DollarSign className="h-6 w-6 text-prospere-red" />
                  </div>
                  <CardTitle className="text-xl mb-2 group-hover:text-prospere-red transition-colors">Monetização</CardTitle>
                  <CardDescription className="text-gray-400 text-sm leading-relaxed">
                    Plano de receita e simulador
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>

            <Link href="/business-plan">
              <Card className="bg-gradient-to-br from-gray-900 to-prospere-black border border-gray-800 hover:border-prospere-red/50 transition-all duration-300 cursor-pointer group hover:shadow-xl hover:shadow-prospere-red/20 hover:-translate-y-1 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-prospere-red/20 to-red-900/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <TrendingUp className="h-6 w-6 text-prospere-red" />
                  </div>
                  <CardTitle className="text-xl mb-2 group-hover:text-prospere-red transition-colors">Business Plan</CardTitle>
                  <CardDescription className="text-gray-400 text-sm leading-relaxed">
                    Visão executiva do projeto
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
