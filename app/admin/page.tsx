"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  TrendingUp, 
  Users, 
  Calendar, 
  DollarSign, 
  BarChart3, 
  Settings, 
  FileText,
  Plus,
  Edit,
  Trash2,
  Search,
  Download,
  Eye
} from "lucide-react";
import { mockEvents } from "@/lib/mock-data";
import { formatCurrency, formatDate } from "@/lib/utils";
import Link from "next/link";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"overview" | "events" | "guests" | "partners" | "reports">("overview");

  // KPIs calculados
  const thisMonthEvents = mockEvents.filter(e => {
    const eventDate = new Date(e.date);
    const now = new Date();
    return eventDate.getMonth() === now.getMonth() && eventDate.getFullYear() === now.getFullYear();
  }).length;

  const avgOccupancy = mockEvents.length > 0
    ? Math.round(mockEvents.reduce((acc, e) => acc + (e.occupied / e.capacity), 0) / mockEvents.length * 100)
    : 0;

  const totalRevenue = mockEvents.reduce((acc, e) => acc + (e.revenue || 0), 0);
  const totalCost = mockEvents.reduce((acc, e) => acc + (e.budget || 0), 0);
  const totalMargin = totalRevenue - totalCost;

  const opportunitiesValue = 1250000; // Mock

  const kpis = [
    {
      title: "Eventos este mês",
      value: thisMonthEvents,
      change: "+12%",
      icon: Calendar,
      color: "text-blue-400",
      bgColor: "bg-blue-500/20",
    },
    {
      title: "Ocupação média",
      value: `${avgOccupancy}%`,
      change: "+5%",
      icon: BarChart3,
      color: "text-green-400",
      bgColor: "bg-green-500/20",
    },
    {
      title: "Receita total",
      value: formatCurrency(totalRevenue),
      change: "+18%",
      icon: DollarSign,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/20",
    },
    {
      title: "Oportunidades",
      value: formatCurrency(opportunitiesValue),
      change: "+24%",
      icon: TrendingUp,
      color: "text-prospere-red",
      bgColor: "bg-prospere-red/20",
    },
  ];

  return (
    <div className="min-h-screen bg-prospere-black py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-gray-400">Painel de controle do Camarote Prospere</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-gray-800">
          {[
            { id: "overview", label: "Visão Geral", icon: BarChart3 },
            { id: "events", label: "Eventos", icon: Calendar },
            { id: "guests", label: "Convidados", icon: Users },
            { id: "partners", label: "Parceiros", icon: Users },
            { id: "reports", label: "Relatórios", icon: FileText },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-3 border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-prospere-red text-prospere-red"
                  : "border-transparent text-gray-400 hover:text-gray-300"
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            {/* KPIs */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {kpis.map((kpi, index) => (
                <Card
                  key={index}
                  className="bg-gray-900 border-gray-800 hover:border-gray-700 transition-all hover:shadow-lg hover:shadow-prospere-red/10"
                >
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-gray-400">
                      {kpi.title}
                    </CardTitle>
                    <div className={`p-2 rounded-lg ${kpi.bgColor}`}>
                      <kpi.icon className={`h-4 w-4 ${kpi.color}`} />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold mb-1">{kpi.value}</div>
                    <p className="text-xs text-green-400">{kpi.change} vs mês anterior</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Charts Section */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Revenue vs Cost */}
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle>Receita vs Custo</CardTitle>
                  <CardDescription>Últimos 6 meses</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-gray-500">
                    <div className="text-center">
                      <BarChart3 className="h-12 w-12 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">Gráfico de receita vs custo</p>
                      <p className="text-xs">(Integração com Recharts)</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Events */}
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle>Eventos Recentes</CardTitle>
                  <CardDescription>Últimos 5 eventos</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockEvents.slice(0, 5).map((event) => (
                      <div
                        key={event.id}
                        className="flex items-center justify-between p-3 bg-prospere-black rounded-lg border border-gray-800 hover:border-gray-700 transition-colors"
                      >
                        <div className="flex-1">
                          <div className="font-medium text-sm">{event.name}</div>
                          <div className="text-xs text-gray-400">
                            {formatDate(event.date)} · {event.occupied}/{event.capacity} lugares
                          </div>
                        </div>
                        <Link href={`/evento/${event.id}`}>
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </Link>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Financial Summary */}
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle>Resumo Financeiro</CardTitle>
                <CardDescription>Total acumulado</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-prospere-black rounded-lg border border-gray-800">
                    <div className="text-sm text-gray-400 mb-2">Receita Total</div>
                    <div className="text-2xl font-bold text-green-400">{formatCurrency(totalRevenue)}</div>
                  </div>
                  <div className="text-center p-4 bg-prospere-black rounded-lg border border-gray-800">
                    <div className="text-sm text-gray-400 mb-2">Custo Total</div>
                    <div className="text-2xl font-bold text-red-400">{formatCurrency(totalCost)}</div>
                  </div>
                  <div className="text-center p-4 bg-prospere-black rounded-lg border border-gray-800">
                    <div className="text-sm text-gray-400 mb-2">Margem</div>
                    <div className={`text-2xl font-bold ${totalMargin >= 0 ? "text-green-400" : "text-red-400"}`}>
                      {formatCurrency(totalMargin)}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Events Tab */}
        {activeTab === "events" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div className="flex-1 max-w-sm">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Buscar eventos..."
                    className="pl-10 bg-gray-900 border-gray-800"
                  />
                </div>
              </div>
              <Button className="bg-prospere-red hover:bg-prospere-red/90">
                <Plus className="h-4 w-4 mr-2" />
                Novo Evento
              </Button>
            </div>

            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle>Eventos</CardTitle>
                <CardDescription>Gerencie todos os eventos do camarote</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockEvents.map((event) => (
                    <div
                      key={event.id}
                      className="flex items-center justify-between p-4 bg-prospere-black rounded-lg border border-gray-800 hover:border-gray-700 transition-colors"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="font-semibold">{event.name}</div>
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            event.status === "confirmado" ? "bg-green-500/20 text-green-400" :
                            event.status === "planejado" ? "bg-blue-500/20 text-blue-400" :
                            "bg-gray-500/20 text-gray-400"
                          }`}>
                            {event.status}
                          </span>
                        </div>
                        <div className="text-sm text-gray-400">
                          {formatDate(event.date)} · {event.venue} · {event.occupied}/{event.capacity} lugares
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Link href={`/evento/${event.id}`}>
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </Link>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-300">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Guests Tab */}
        {activeTab === "guests" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div className="flex-1 max-w-sm">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Buscar convidados..."
                    className="pl-10 bg-gray-900 border-gray-800"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="border-gray-700">
                  <Download className="h-4 w-4 mr-2" />
                  Importar CSV
                </Button>
                <Button className="bg-prospere-red hover:bg-prospere-red/90">
                  <Plus className="h-4 w-4 mr-2" />
                  Novo Convidado
                </Button>
              </div>
            </div>

            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle>Convidados VIP</CardTitle>
                <CardDescription>Gerencie a lista de convidados e pipeline</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 text-gray-500">
                  <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Módulo de Convidados será implementado na próxima etapa</p>
                  <p className="text-sm mt-2">Pipeline: Lead → Convidado → Confirmado → Presente → Pós-evento</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Partners Tab */}
        {activeTab === "partners" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div className="flex-1 max-w-sm">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Buscar parceiros..."
                    className="pl-10 bg-gray-900 border-gray-800"
                  />
                </div>
              </div>
              <Button className="bg-prospere-red hover:bg-prospere-red/90">
                <Plus className="h-4 w-4 mr-2" />
                Novo Parceiro
              </Button>
            </div>

            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle>Parceiros</CardTitle>
                <CardDescription>Gerencie parceiros e cotas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 text-gray-500">
                  <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Lista de parceiros será implementada</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Reports Tab */}
        {activeTab === "reports" && (
          <div className="space-y-6">
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle>Relatórios</CardTitle>
                <CardDescription>Gere relatórios e exporte em PDF</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <Button variant="outline" className="h-auto p-4 border-gray-800 hover:border-gray-700 justify-start">
                    <FileText className="h-5 w-5 mr-3" />
                    <div className="text-left">
                      <div className="font-semibold">Relatório Mensal</div>
                      <div className="text-sm text-gray-400">Resumo de eventos e receita</div>
                    </div>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 border-gray-800 hover:border-gray-700 justify-start">
                    <FileText className="h-5 w-5 mr-3" />
                    <div className="text-left">
                      <div className="font-semibold">Relatório de Evento</div>
                      <div className="text-sm text-gray-400">Detalhes pós-evento</div>
                    </div>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 border-gray-800 hover:border-gray-700 justify-start">
                    <FileText className="h-5 w-5 mr-3" />
                    <div className="text-left">
                      <div className="font-semibold">Relatório Financeiro</div>
                      <div className="text-sm text-gray-400">Análise de receitas e custos</div>
                    </div>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 border-gray-800 hover:border-gray-700 justify-start">
                    <FileText className="h-5 w-5 mr-3" />
                    <div className="text-left">
                      <div className="font-semibold">Relatório de Oportunidades</div>
                      <div className="text-sm text-gray-400">Leads e conversões</div>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
