"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Building, Clock, Info } from "lucide-react";

export default function NeoQuimicaPage() {
  return (
    <div className="min-h-screen bg-prospere-black py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/20 border border-green-500/30 mb-6">
            <Building className="h-4 w-4 text-green-400" />
            <span className="text-sm text-green-300 font-medium">Em Desenvolvimento</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-green-300 via-green-400 to-green-500 leading-tight">
            Neo Química Arena
          </h1>
          <div className="h-px w-32 bg-gradient-to-r from-transparent via-green-500 to-transparent mx-auto mb-6"></div>
          <p className="text-xl md:text-2xl text-gray-300 mb-4 font-light">
            Camarote Prospere
          </p>
          <p className="text-lg text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
            Em breve, novas experiências premium na Neo Química Arena
          </p>
        </div>

        <Card className="bg-gradient-to-br from-gray-900 to-prospere-black border border-green-900/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Info className="h-6 w-6 text-green-400" />
              Informações
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-300">
            <p>
              O módulo do Camarote Prospere para a Neo Química Arena está em desenvolvimento.
            </p>
            <p>
              Em breve você poderá gerenciar experiências premium, camarotes e eventos na Neo Química Arena através desta plataforma.
            </p>
            <div className="pt-4 border-t border-gray-800">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Clock className="h-4 w-4" />
                <span>Em breve</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 text-center">
          <Button 
            size="lg" 
            variant="outline"
            className="border-green-600/50 hover:border-green-500 hover:bg-green-500/10 text-white"
            asChild
          >
            <Link href="/">Voltar para Allianz Parque</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
