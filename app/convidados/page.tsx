"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Users,
  Search,
  Plus,
  Download,
  Upload,
  Mail,
  MessageSquare,
  QrCode,
  CheckCircle,
  Clock,
  UserCheck,
  FileText,
  Tag,
  Filter,
  Eye,
  Edit,
} from "lucide-react";
import { mockGuests } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";
import Link from "next/link";

import { GuestStatus } from "@/types";

const pipelineLabels: Record<GuestStatus | "lead", string> = {
  lead: "Lead",
  convidado: "Convidado",
  enviado: "Enviado",
  confirmado: "Confirmado",
  presente: "Presente",
  "no-show": "No Show",
};

const pipelineColors: Record<GuestStatus | "lead", string> = {
  lead: "bg-gray-500/20 text-gray-400 border-gray-500",
  convidado: "bg-blue-500/20 text-blue-400 border-blue-500",
  enviado: "bg-blue-500/20 text-blue-400 border-blue-500",
  confirmado: "bg-yellow-500/20 text-yellow-400 border-yellow-500",
  presente: "bg-green-500/20 text-green-400 border-green-500",
  "no-show": "bg-red-500/20 text-red-400 border-red-500",
};

export default function ConvidadosPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStage, setFilterStage] = useState<GuestStatus | "all">("all");
  const [filterTag, setFilterTag] = useState<string | "all">("all");

  const tags = ["investidor", "parceiro", "imoveis", "esportes", "influenciador", "cliente-premium"];

  const filteredGuests = mockGuests.filter((guest) => {
    const matchesSearch =
      guest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guest.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guest.company?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStage = filterStage === "all" || guest.status === filterStage;
    const matchesTag = filterTag === "all" || guest.tags?.includes(filterTag as any);
    return matchesSearch && matchesStage && matchesTag;
  });

  const getStageStats = () => {
    const stats: Record<GuestStatus | "total", number> = {
      convidado: 0,
      enviado: 0,
      confirmado: 0,
      presente: 0,
      "no-show": 0,
      total: mockGuests.length,
    };
    mockGuests.forEach((guest) => {
      stats[guest.status] = (stats[guest.status] || 0) + 1;
    });
    return stats;
  };

  const stageStats = getStageStats();

  return (
    <div className="min-h-screen bg-prospere-black py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">Convidados VIP</h1>
              <p className="text-gray-400">CRM premium - Gerencie convidados e pipeline</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="border-gray-700">
                <Upload className="h-4 w-4 mr-2" />
                Importar CSV
              </Button>
              <Button className="bg-prospere-red hover:bg-prospere-red/90">
                <Plus className="h-4 w-4 mr-2" />
                Novo Convidado
              </Button>
            </div>
          </div>

          {/* Pipeline Stats */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-6">
            <Card className="bg-gray-900 border-gray-800">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold mb-1">{stageStats.total}</div>
                <div className="text-xs text-gray-400">Total</div>
              </CardContent>
            </Card>
            {Object.entries(pipelineLabels).filter(([stage]) => stage !== "lead").map(([stage, label]) => (
              <Card
                key={stage}
                className={`bg-gray-900 border-gray-800 border ${pipelineColors[stage as GuestStatus]}`}
              >
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold mb-1">{stageStats[stage as GuestStatus] || 0}</div>
                  <div className="text-xs">{label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Filters */}
        <Card className="bg-gray-900 border-gray-800 mb-6">
          <CardContent className="p-4">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Buscar por nome, email ou empresa..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-prospere-black border-gray-800"
                />
              </div>
              <Select value={filterStage} onValueChange={(value) => setFilterStage(value as any)}>
                <SelectTrigger className="bg-prospere-black border-gray-800">
                  <SelectValue placeholder="Filtrar por estágio" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os estágios</SelectItem>
                  {Object.entries(pipelineLabels).filter(([stage]) => stage !== "lead").map(([stage, label]) => (
                    <SelectItem key={stage} value={stage}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={filterTag} onValueChange={(value) => setFilterTag(value)}>
                <SelectTrigger className="bg-prospere-black border-gray-800">
                  <SelectValue placeholder="Filtrar por tag" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas as tags</SelectItem>
                  {tags.map((tag) => (
                    <SelectItem key={tag} value={tag}>
                      {tag.charAt(0).toUpperCase() + tag.slice(1).replace(/-/g, " ")}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Guest List */}
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle>Lista de Convidados</CardTitle>
            <CardDescription>
              {filteredGuests.length} convidado(s) encontrado(s)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredGuests.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Nenhum convidado encontrado</p>
                </div>
              ) : (
                filteredGuests.map((guest) => (
                  <div
                    key={guest.id}
                    className="flex items-center justify-between p-4 bg-prospere-black rounded-lg border border-gray-800 hover:border-gray-700 transition-all group"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      {/* Avatar */}
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-prospere-red to-gray-800 flex items-center justify-center text-white font-semibold">
                        {guest.name.charAt(0).toUpperCase()}
                      </div>

                      {/* Info */}
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <div className="font-semibold">{guest.name}</div>
                          <span
                            className={`px-2 py-1 text-xs rounded-full border ${pipelineColors[guest.status]}`}
                          >
                            {pipelineLabels[guest.status]}
                          </span>
                        </div>
                        <div className="text-sm text-gray-400 space-x-4">
                          {guest.email && <span>{guest.email}</span>}
                          {guest.company && <span>· {guest.company}</span>}
                          {guest.phone && <span>· {guest.phone}</span>}
                        </div>
                        {guest.tags && guest.tags.length > 0 && (
                          <div className="flex gap-2 mt-2">
                            {guest.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-1 text-xs rounded bg-gray-800 text-gray-300"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {guest.qrCode && (
                        <Button variant="ghost" size="sm" title="Ver QR Code">
                          <QrCode className="h-4 w-4" />
                        </Button>
                      )}
                      <Button variant="ghost" size="sm" title="Enviar convite por email">
                        <Mail className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" title="Enviar convite por WhatsApp">
                        <MessageSquare className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" title="Editar">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Pipeline Visualization */}
        <Card className="bg-gray-900 border-gray-800 mt-6">
          <CardHeader>
            <CardTitle>Pipeline de Convidados</CardTitle>
            <CardDescription>Visualização do funil de conversão</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-5 gap-4">
              {Object.entries(pipelineLabels).filter(([stage]) => stage !== "lead").map(([stage, label]) => {
                const count = stageStats[stage as GuestStatus] || 0;
                const percentage = stageStats.total > 0 ? (count / stageStats.total) * 100 : 0;
                return (
                  <div key={stage} className="text-center">
                    <div className={`p-4 rounded-lg border ${pipelineColors[stage as GuestStatus]} mb-3`}>
                      <div className="text-3xl font-bold mb-1">{count}</div>
                      <div className="text-sm font-medium">{label}</div>
                      <div className="text-xs text-gray-400 mt-1">
                        {percentage.toFixed(0)}%
                      </div>
                    </div>
                    <div className="h-32 bg-gray-800 rounded-lg flex items-end justify-center p-2">
                      <div
                        className="bg-prospere-red rounded-t w-full transition-all"
                        style={{ height: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
