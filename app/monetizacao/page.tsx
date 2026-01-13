"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatCurrency } from "@/lib/utils";
import { DollarSign, TrendingUp, Users, Calendar } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function MonetizacaoPage() {
  const [simulator, setSimulator] = useState({
    jogosPorMes: 3,
    showsPorMes: 1,
    eventosCorporativosPorMes: 2,
    ocupacaoMedia: 16,
    ticketMedio: 350,
    percentualParceirosLeads: 45,
    conversaoLeads: 25,
    comissaoMedia: 8500,
  });

  const calcularReceita = () => {
    const eventosPorMes = simulator.jogosPorMes + simulator.showsPorMes + simulator.eventosCorporativosPorMes;
    const eventosPorAno = eventosPorMes * 12;
    const receitaIngressos = eventosPorAno * simulator.ocupacaoMedia * simulator.ticketMedio;
    const oportunidades = eventosPorAno * simulator.ocupacaoMedia * (simulator.percentualParceirosLeads / 100);
    const vendas = oportunidades * (simulator.conversaoLeads / 100);
    const receitaComissoes = vendas * simulator.comissaoMedia;
    return {
      receitaIngressos,
      receitaComissoes,
      total: receitaIngressos + receitaComissoes,
      oportunidades,
      vendas,
    };
  };

  const calcularCustos = () => {
    const eventosPorMes = simulator.jogosPorMes + simulator.showsPorMes + simulator.eventosCorporativosPorMes;
    const eventosPorAno = eventosPorMes * 12;
    const custoFixoAnual = 240000; // Locação + estrutura
    const custoPorEvento = 4500; // Buffet + recepção + segurança
    const custoVariavel = eventosPorAno * custoPorEvento;
    return {
      fixo: custoFixoAnual,
      variavel: custoVariavel,
      total: custoFixoAnual + custoVariavel,
    };
  };

  const receitas = calcularReceita();
  const custos = calcularCustos();
  const margem = receitas.total - custos.total;
  const margemPercentual = (margem / receitas.total) * 100;
  const roi = (margem / custos.total) * 100;

  const chartData = [
    { name: "Jan", receita: receitas.total / 12, custo: custos.total / 12 },
    { name: "Fev", receita: receitas.total / 12, custo: custos.total / 12 },
    { name: "Mar", receita: receitas.total / 12, custo: custos.total / 12 },
    { name: "Abr", receita: receitas.total / 12, custo: custos.total / 12 },
    { name: "Mai", receita: receitas.total / 12, custo: custos.total / 12 },
    { name: "Jun", receita: receitas.total / 12, custo: custos.total / 12 },
  ];

  const revenueSources = [
    { name: "Ingressos", value: receitas.receitaIngressos },
    { name: "Comissões", value: receitas.receitaComissoes },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">Plano de Monetização</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Revenue Engine interativo - Simule diferentes cenários e projeções de receita
          </p>
        </div>

        {/* KPIs */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <Card className="bg-gray-900 border-gray-800">
            <CardHeader className="pb-2">
              <CardDescription>Receita Total Prevista</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-prospere-red">
                {formatCurrency(receitas.total)}
              </div>
              <p className="text-xs text-gray-400 mt-1">por ano</p>
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-800">
            <CardHeader className="pb-2">
              <CardDescription>Custo Total</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-300">
                {formatCurrency(custos.total)}
              </div>
              <p className="text-xs text-gray-400 mt-1">por ano</p>
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-800">
            <CardHeader className="pb-2">
              <CardDescription>Margem</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">
                {formatCurrency(margem)}
              </div>
              <p className="text-xs text-gray-400 mt-1">
                {margemPercentual.toFixed(1)}% de margem
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-800">
            <CardHeader className="pb-2">
              <CardDescription>ROI Anual</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-400">
                {roi.toFixed(1)}%
              </div>
              <p className="text-xs text-gray-400 mt-1">retorno sobre investimento</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Simulador */}
          <Card className="bg-gray-900 border-gray-800 lg:col-span-1">
            <CardHeader>
              <CardTitle>Simulador</CardTitle>
              <CardDescription>Ajuste os parâmetros para simular diferentes cenários</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="jogos">Jogos por mês</Label>
                <Input
                  id="jogos"
                  type="number"
                  min="0"
                  max="10"
                  value={simulator.jogosPorMes}
                  onChange={(e) =>
                    setSimulator({ ...simulator, jogosPorMes: parseInt(e.target.value) || 0 })
                  }
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="shows">Shows por mês</Label>
                <Input
                  id="shows"
                  type="number"
                  min="0"
                  max="10"
                  value={simulator.showsPorMes}
                  onChange={(e) =>
                    setSimulator({ ...simulator, showsPorMes: parseInt(e.target.value) || 0 })
                  }
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="corp">Eventos corporativos por mês</Label>
                <Input
                  id="corp"
                  type="number"
                  min="0"
                  max="10"
                  value={simulator.eventosCorporativosPorMes}
                  onChange={(e) =>
                    setSimulator({
                      ...simulator,
                      eventosCorporativosPorMes: parseInt(e.target.value) || 0,
                    })
                  }
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="ocupacao">Ocupação média (0-21)</Label>
                <Input
                  id="ocupacao"
                  type="number"
                  min="0"
                  max="21"
                  value={simulator.ocupacaoMedia}
                  onChange={(e) =>
                    setSimulator({ ...simulator, ocupacaoMedia: parseInt(e.target.value) || 0 })
                  }
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="ticket">Ticket médio por pessoa (R$)</Label>
                <Input
                  id="ticket"
                  type="number"
                  min="0"
                  value={simulator.ticketMedio}
                  onChange={(e) =>
                    setSimulator({ ...simulator, ticketMedio: parseInt(e.target.value) || 0 })
                  }
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="leads">% Parceiros que viram leads</Label>
                <Input
                  id="leads"
                  type="number"
                  min="0"
                  max="100"
                  value={simulator.percentualParceirosLeads}
                  onChange={(e) =>
                    setSimulator({
                      ...simulator,
                      percentualParceirosLeads: parseInt(e.target.value) || 0,
                    })
                  }
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="conversao">Conversão leads → vendas (%)</Label>
                <Input
                  id="conversao"
                  type="number"
                  min="0"
                  max="100"
                  value={simulator.conversaoLeads}
                  onChange={(e) =>
                    setSimulator({ ...simulator, conversaoLeads: parseInt(e.target.value) || 0 })
                  }
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="comissao">Comissão média (R$)</Label>
                <Input
                  id="comissao"
                  type="number"
                  min="0"
                  value={simulator.comissaoMedia}
                  onChange={(e) =>
                    setSimulator({ ...simulator, comissaoMedia: parseInt(e.target.value) || 0 })
                  }
                  className="mt-1"
                />
              </div>
            </CardContent>
          </Card>

          {/* Gráficos */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle>Receita vs Custo (Semestral)</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#1F2937", border: "1px solid #374151" }}
                    />
                    <Legend />
                    <Bar dataKey="receita" fill="#D10F1A" name="Receita" />
                    <Bar dataKey="custo" fill="#6B7280" name="Custo" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle>Fontes de Receita</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={revenueSources}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#1F2937", border: "1px solid #374151" }}
                      formatter={(value: number) => formatCurrency(value)}
                    />
                    <Bar dataKey="value" fill="#D10F1A" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Fontes de Receita */}
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle>Fontes de Receita</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-prospere-black rounded-lg border border-gray-800">
                    <div>
                      <div className="font-semibold">Cotista Parceiro</div>
                      <div className="text-sm text-gray-400">Cota anual/mensal</div>
                    </div>
                    <div className="text-prospere-red font-bold">R$ 120.000/ano</div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-prospere-black rounded-lg border border-gray-800">
                    <div>
                      <div className="font-semibold">Patrocínio por Evento</div>
                      <div className="text-sm text-gray-400">Ativação de marca</div>
                    </div>
                    <div className="text-prospere-red font-bold">R$ 8.000/evento</div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-prospere-black rounded-lg border border-gray-800">
                    <div>
                      <div className="font-semibold">Experiência Corporativa</div>
                      <div className="text-sm text-gray-400">Ticket por pessoa</div>
                    </div>
                    <div className="text-prospere-red font-bold">R$ 350/pessoa</div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-prospere-black rounded-lg border border-gray-800">
                    <div>
                      <div className="font-semibold">Comissões de Vendas</div>
                      <div className="text-sm text-gray-400">Consórcios/Imóveis/Esportes</div>
                    </div>
                    <div className="text-prospere-red font-bold">R$ {simulator.comissaoMedia.toLocaleString()}/venda</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
