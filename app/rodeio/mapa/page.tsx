"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Users, Eye, Calendar, Star, Zap, Crown, CheckCircle, XCircle, Clock } from "lucide-react";
import { rodeioEvent } from "@/lib/rodeio-data";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";

export default function RodeioMapaPage() {
  const [selectedCamarote, setSelectedCamarote] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'livre' | 'reservado' | 'fechado'>('all');

  const filteredCamarotes = rodeioEvent.camarotes.filter(c => {
    if (filter === 'all') return true;
    return c.status === filter;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'backstage':
        return Crown;
      case 'premium':
        return Star;
      default:
        return MapPin;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'backstage':
        return 'text-yellow-400 border-yellow-500/50 bg-yellow-500/10';
      case 'premium':
        return 'text-purple-400 border-purple-500/50 bg-purple-500/10';
      default:
        return 'text-blue-400 border-blue-500/50 bg-blue-500/10';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'livre':
        return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'reservado':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'fechado':
        return 'bg-red-500/20 text-red-400 border-red-500/50';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  return (
    <div className="min-h-screen py-20 bg-prospere-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/20 border border-amber-500/30 mb-6">
            <MapPin className="h-4 w-4 text-amber-400" />
            <span className="text-sm text-amber-300 font-medium">Mapa de Camarotes</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500">
            Camarotes Prospere
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Visualize e reserve camarotes disponíveis para o Rodeio de Hortolândia 2026
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-8 justify-center">
          <Button
            variant={filter === 'all' ? 'default' : 'outline'}
            onClick={() => setFilter('all')}
            className={filter === 'all' ? 'bg-amber-600 hover:bg-amber-700' : ''}
          >
            Todos ({rodeioEvent.camarotes.length})
          </Button>
          <Button
            variant={filter === 'livre' ? 'default' : 'outline'}
            onClick={() => setFilter('livre')}
            className={filter === 'livre' ? 'bg-green-600 hover:bg-green-700' : ''}
          >
            <CheckCircle className="h-4 w-4 mr-2" />
            Livres ({rodeioEvent.camarotes.filter(c => c.status === 'livre').length})
          </Button>
          <Button
            variant={filter === 'reservado' ? 'default' : 'outline'}
            onClick={() => setFilter('reservado')}
            className={filter === 'reservado' ? 'bg-yellow-600 hover:bg-yellow-700' : ''}
          >
            <Clock className="h-4 w-4 mr-2" />
            Reservados ({rodeioEvent.camarotes.filter(c => c.status === 'reservado').length})
          </Button>
          <Button
            variant={filter === 'fechado' ? 'default' : 'outline'}
            onClick={() => setFilter('fechado')}
            className={filter === 'fechado' ? 'bg-red-600 hover:bg-red-700' : ''}
          >
            <XCircle className="h-4 w-4 mr-2" />
            Fechados ({rodeioEvent.camarotes.filter(c => c.status === 'fechado').length})
          </Button>
        </div>

        {/* Camarotes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCamarotes.map((camarote) => {
            const TypeIcon = getTypeIcon(camarote.type);
            const isSelected = selectedCamarote === camarote.id;
            const availableNightsCount = camarote.availableNights.length;

            return (
              <Card
                key={camarote.id}
                className={`bg-gradient-to-br from-gray-900 to-prospere-black border transition-all cursor-pointer hover:scale-105 ${
                  isSelected
                    ? 'border-amber-500 shadow-lg shadow-amber-500/20'
                    : getTypeColor(camarote.type)
                }`}
                onClick={() => setSelectedCamarote(isSelected ? null : camarote.id)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <TypeIcon className={`h-5 w-5 ${getTypeColor(camarote.type).split(' ')[0]}`} />
                      <CardTitle className="text-white">{camarote.name}</CardTitle>
                    </div>
                    <div className={`px-2 py-1 rounded text-xs font-medium border ${getStatusColor(camarote.status)}`}>
                      {camarote.status}
                    </div>
                  </div>
                  <CardDescription className="text-gray-400">
                    {camarote.type === 'backstage' && 'Camarote Backstage Premium'}
                    {camarote.type === 'premium' && 'Camarote Premium'}
                    {camarote.type === 'corporativo' && 'Camarote Corporativo'}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Capacity */}
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-300">Capacidade: <strong className="text-white">{camarote.capacity}</strong> pessoas</span>
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-300">{camarote.location}</span>
                  </div>

                  {/* View */}
                  <div className="flex items-center gap-2 text-sm">
                    <Eye className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-300">{camarote.view}</span>
                  </div>

                  {/* Available Nights */}
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-300">
                      {availableNightsCount} {availableNightsCount === 1 ? 'noite disponível' : 'noites disponíveis'}
                    </span>
                  </div>

                  {/* Features */}
                  {camarote.features.length > 0 && (
                    <div className="pt-2 border-t border-gray-800">
                      <p className="text-xs text-gray-400 mb-2">Inclui:</p>
                      <div className="flex flex-wrap gap-2">
                        {camarote.features.slice(0, 3).map((feature, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-gray-800/50 rounded text-xs text-gray-300"
                          >
                            {feature}
                          </span>
                        ))}
                        {camarote.features.length > 3 && (
                          <span className="px-2 py-1 bg-gray-800/50 rounded text-xs text-gray-300">
                            +{camarote.features.length - 3} mais
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Price */}
                  {camarote.pricePerNight && (
                    <div className="pt-2 border-t border-gray-800">
                      <p className="text-sm text-gray-400">A partir de</p>
                      <p className="text-2xl font-bold text-amber-400">
                        {formatCurrency(camarote.pricePerNight)}
                        <span className="text-sm text-gray-400 font-normal">/noite</span>
                      </p>
                    </div>
                  )}

                  {/* Actions */}
                  {camarote.status === 'livre' && (
                    <div className="flex gap-2 pt-2">
                      <Button
                        variant="outline"
                        className="flex-1 border-amber-600/50 hover:border-amber-500 hover:bg-amber-500/10 text-white"
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                        asChild
                      >
                        <Link href={`/reservas?evento=rodeio&camarote=${camarote.id}`}>
                          Reservar
                        </Link>
                      </Button>
                      <Button
                        variant="default"
                        className="flex-1 bg-amber-600 hover:bg-amber-700"
                        onClick={(e) => {
                          e.stopPropagation();
                          // Ver detalhes
                        }}
                      >
                        Detalhes
                      </Button>
                    </div>
                  )}

                  {camarote.status === 'reservado' && (
                    <div className="pt-2">
                      <Button
                        variant="outline"
                        className="w-full border-yellow-600/50 text-yellow-400"
                        disabled
                      >
                        Reservado
                      </Button>
                    </div>
                  )}

                  {camarote.status === 'fechado' && (
                    <div className="pt-2">
                      <Button
                        variant="outline"
                        className="w-full border-red-600/50 text-red-400"
                        disabled
                      >
                        Indisponível
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Info Card */}
        <div className="mt-12">
          <Card className="bg-gradient-to-r from-amber-900/20 to-amber-800/20 border-amber-700/50">
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl font-bold mb-3 text-amber-400">Tipos de Camarotes</h3>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li className="flex items-center gap-2">
                      <Crown className="h-4 w-4 text-yellow-400" />
                      <span><strong>Backstage:</strong> Acesso exclusivo ao backstage e palco</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-purple-400" />
                      <span><strong>Premium:</strong> Open bar, buffet premium e experiências exclusivas</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-blue-400" />
                      <span><strong>Corporativo:</strong> Ideal para networking e eventos empresariais</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-3 text-amber-400">Precisa de ajuda?</h3>
                  <p className="text-gray-300 mb-4">
                    Entre em contato com nossa equipe para pacotes personalizados e cotas especiais.
                  </p>
                  <Button className="bg-amber-600 hover:bg-amber-700" asChild>
                    <Link href="/parceiros">Falar com Especialista</Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
