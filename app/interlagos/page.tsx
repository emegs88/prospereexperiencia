"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Clock, Info, Flag, Trophy, Calendar, ChevronRight } from "lucide-react";

export default function InterlagosPage() {
  return (
    <div className="min-h-screen bg-prospere-black py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/20 border border-purple-500/30 mb-6">
            <Zap className="h-4 w-4 text-purple-400" />
            <span className="text-sm text-purple-300 font-medium">Automobilismo Premium</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-purple-400 to-purple-500 leading-tight">
            Interlagos
          </h1>
          <div className="h-px w-32 bg-gradient-to-r from-transparent via-purple-500 to-transparent mx-auto mb-6"></div>
          <p className="text-xl md:text-2xl text-gray-300 mb-4 font-light">
            Camarote Prospere
          </p>
          <p className="text-lg text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
            Experiências premium no Autódromo de Interlagos
          </p>
        </div>

        {/* Copa HB20 Card */}
        <Link href="/interlagos/copa-hb20">
          <Card className="bg-gradient-to-br from-purple-900/30 to-prospere-black border-2 border-purple-500/30 hover:border-purple-500/50 transition-all mb-8 group cursor-pointer">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <Flag className="h-7 w-7 text-purple-400" />
                  Copa HB20 - Prospere Racing
                </CardTitle>
                <ChevronRight className="h-6 w-6 text-purple-400 group-hover:translate-x-1 transition-transform" />
              </div>
              <CardDescription className="text-gray-300 text-base mt-2">
                Experiências premium com o piloto Rodrigo Vieira
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-300">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-purple-400" />
                  <span>Piloto: Rodrigo Vieira #23</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-purple-400" />
                  <span>Próximas corridas em 2026</span>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Viva a emoção do automobilismo de perto. Acessos exclusivos ao paddock, grid walk, 
                encontros com o piloto e experiências únicas no Autódromo de Interlagos.
              </p>
              <div className="pt-4 border-t border-gray-800">
                <Button className="w-full bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700">
                  Ver Experiências Disponíveis
                </Button>
              </div>
            </CardContent>
          </Card>
        </Link>

        <Card className="bg-gradient-to-br from-gray-900 to-prospere-black border border-purple-900/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Flag className="h-6 w-6 text-purple-400" />
              Sobre o Autódromo
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-300">
            <p>
              O Autódromo de Interlagos, oficialmente Autódromo José Carlos Pace, é um dos principais 
              circuitos de automobilismo do Brasil, sediando o Grande Prêmio do Brasil de Fórmula 1.
            </p>
            <p>
              O Camarote Prospere no Interlagos oferece experiências premium para eventos automobilísticos, 
              proporcionando vistas privilegiadas e acesso exclusivo.
            </p>
          </CardContent>
        </Card>

        <div className="mt-8 text-center">
          <Button 
            size="lg" 
            variant="outline"
            className="border-purple-600/50 hover:border-purple-500 hover:bg-purple-500/10 text-white"
            asChild
          >
            <Link href="/">Voltar para Allianz Parque</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
