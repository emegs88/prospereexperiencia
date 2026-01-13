"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Target, Users, TrendingUp, DollarSign, Calendar } from "lucide-react";

export const dynamic = 'force-dynamic';

export default function BusinessPlanPage() {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">Business Plan</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Visão executiva do projeto Camarote Prospere
          </p>
        </div>

        {/* Resumo Executivo */}
        <Card className="bg-gray-900 border-gray-800 mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-6 w-6 text-prospere-red" />
              Resumo Executivo
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-300">
            <p>
              O Camarote Prospere é uma plataforma estratégica de negócios localizada no Allianz Parque 
              (Setor Leste, 3º andar), com capacidade para 21 lugares e área de 39m². O projeto visa 
              integrar as três unidades do ecossistema Prospere (Consórcios, Imóveis e Esportes) em uma 
              experiência premium de networking e fechamento de negócios.
            </p>
            <p>
              Com acesso privilegiado a eventos de alta visibilidade (jogos do Palmeiras, shows 
              internacionais e eventos corporativos), o camarote serve como ambiente ideal para 
              relacionamento com clientes premium, captação de investidores e ativação de marca.
            </p>
          </CardContent>
        </Card>

        {/* Objetivo e Tese */}
        <Card className="bg-gray-900 border-gray-800 mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-6 w-6 text-prospere-red" />
              Objetivo e Tese
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-300">
            <div>
              <h3 className="font-semibold text-white mb-2">Objetivo</h3>
              <p>
                Criar uma plataforma premium de networking e negócios que integre as três unidades 
                Prospere, gerando oportunidades de fechamento de negócios, captação de investidores 
                e ativação de marca em ambiente de alto prestígio.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-2">Tese</h3>
              <p>
                Grandes negócios são fechados em ambientes de alto prestígio. O acesso exclusivo ao 
                Camarote Prospere no Allianz Parque oferece um diferencial competitivo para relacionamento 
                com clientes premium, gerando ROI através de vendas diretas (consórcios/imóveis) e 
                comissões de fechamento.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Público-alvo */}
        <Card className="bg-gray-900 border-gray-800 mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-6 w-6 text-prospere-red" />
              Público-alvo
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-prospere-black rounded-lg border border-gray-800">
                <h3 className="font-semibold mb-2">Empresários e Investidores</h3>
                <p className="text-sm text-gray-400">
                  Alto poder aquisitivo, interessados em consórcios de alto valor e oportunidades de investimento.
                </p>
              </div>
              <div className="p-4 bg-prospere-black rounded-lg border border-gray-800">
                <h3 className="font-semibold mb-2">Parceiros e Fornecedores</h3>
                <p className="text-sm text-gray-400">
                  Empresas que buscam exposição premium e relacionamento com público de alta renda.
                </p>
              </div>
              <div className="p-4 bg-prospere-black rounded-lg border border-gray-800">
                <h3 className="font-semibold mb-2">Atletas e Agentes</h3>
                <p className="text-sm text-gray-400">
                  Network do setor esportivo para oportunidades de patrocínio e ativação de marca.
                </p>
              </div>
              <div className="p-4 bg-prospere-black rounded-lg border border-gray-800">
                <h3 className="font-semibold mb-2">Clientes Premium</h3>
                <p className="text-sm text-gray-400">
                  Clientes VIP das unidades Prospere para relacionamento e fidelização.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Operação */}
        <Card className="bg-gray-900 border-gray-800 mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-6 w-6 text-prospere-red" />
              Operação
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 text-gray-300">
              <div>
                <h3 className="font-semibold text-white mb-2">Fluxo do Evento</h3>
                <ol className="list-decimal list-inside space-y-2 ml-4">
                  <li>Seleção de evento e convidados</li>
                  <li>Reserva de camarote e contratação de serviços (buffet, recepção, segurança)</li>
                  <li>Compra de ingressos (garantia Setor Leste)</li>
                  <li>Envio de convites VIP com QR Code</li>
                  <li>Check-in no evento</li>
                  <li>Acompanhamento pós-evento e registro de oportunidades</li>
                </ol>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Custos e Receita */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-gray-900 border-gray-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-6 w-6 text-prospere-red" />
                Custos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between p-3 bg-prospere-black rounded border border-gray-800">
                  <span className="text-gray-400">Custos Fixos (anual)</span>
                  <span className="font-semibold">R$ 240.000</span>
                </div>
                <div className="flex justify-between p-3 bg-prospere-black rounded border border-gray-800">
                  <span className="text-gray-400">Custo por evento</span>
                  <span className="font-semibold">R$ 4.500</span>
                </div>
                <div className="flex justify-between p-3 bg-prospere-black rounded border border-gray-800">
                  <span className="text-gray-400">Total (72 eventos/ano)</span>
                  <span className="font-semibold text-prospere-red">R$ 564.000</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-6 w-6 text-prospere-red" />
                Receita Projetada
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between p-3 bg-prospere-black rounded border border-gray-800">
                  <span className="text-gray-400">Experiências</span>
                  <span className="font-semibold">R$ 604.800</span>
                </div>
                <div className="flex justify-between p-3 bg-prospere-black rounded border border-gray-800">
                  <span className="text-gray-400">Comissões</span>
                  <span className="font-semibold">R$ 275.400</span>
                </div>
                <div className="flex justify-between p-3 bg-prospere-black rounded border border-gray-800">
                  <span className="text-gray-400">Total anual</span>
                  <span className="font-semibold text-green-400">R$ 880.200</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Roadmap */}
        <Card className="bg-gray-900 border-gray-800 mb-8">
          <CardHeader>
            <CardTitle>Roadmap 12 Meses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { month: "Mês 1-3", title: "Setup e Operação Inicial", desc: "Estruturação operacional, primeiros eventos e validação" },
                { month: "Mês 4-6", title: "Crescimento e Otimização", desc: "Aumento de eventos, otimização de processos" },
                { month: "Mês 7-9", title: "Expansão de Parcerias", desc: "Ampliação de parcerias e eventos dedicados" },
                { month: "Mês 10-12", title: "Consolidação e ROI", desc: "Consolidação operacional e alcance de ROI positivo" },
              ].map((item, index) => (
                <div key={index} className="flex gap-4 p-4 bg-prospere-black rounded-lg border border-gray-800">
                  <div className="font-semibold text-prospere-red min-w-[100px]">{item.month}</div>
                  <div>
                    <div className="font-semibold mb-1">{item.title}</div>
                    <div className="text-sm text-gray-400">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* CTA */}
        <div className="text-center">
          <Button 
            size="lg" 
            onClick={() => {
              // Aqui integraria com geração de PDF
              alert("Exportar PDF - funcionalidade a ser implementada");
            }}
          >
            Exportar PDF
          </Button>
        </div>
      </div>
    </div>
  );
}
