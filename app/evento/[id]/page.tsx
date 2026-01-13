"use client";

import { use } from "react";
import { getEventById } from "@/lib/mock-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import Link from "next/link";
import { MapPin, Calendar, Clock, Users, Ticket, ShoppingCart, Share2, QrCode } from "lucide-react";

interface PageProps {
  params: Promise<{ id: string }> | { id: string };
}

export default function EventoPage({ params }: PageProps) {
  // Handle both Promise and direct object for Next.js compatibility
  const resolvedParams = params instanceof Promise ? use(params) : params;
  const { id } = resolvedParams;
  const event = getEventById(id);

  if (!event) {
    return (
      <div className="min-h-screen py-20 flex items-center justify-center">
        <Card className="bg-gray-900 border-gray-800">
          <CardContent className="py-12 text-center">
            <h2 className="text-2xl font-bold mb-4">Evento não encontrado</h2>
            <Button asChild>
              <Link href="/agenda">Voltar para Agenda</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Button variant="ghost" className="mb-4" asChild>
            <Link href="/agenda">← Voltar para Agenda</Link>
          </Button>
          <h1 className="text-4xl font-bold mb-4">{event.name}</h1>
          <p className="text-xl text-gray-400">{event.description}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* Informações principais */}
          <Card className="bg-gray-900 border-gray-800 md:col-span-2">
            <CardHeader>
              <CardTitle>Informações do Evento</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-prospere-red" />
                <div>
                  <div className="text-sm text-gray-400">Data</div>
                  <div className="font-medium">{formatDateTime(event.date)}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-prospere-red" />
                <div>
                  <div className="text-sm text-gray-400">Horário</div>
                  <div className="font-medium">{event.time}</div>
                  {event.ticketInfo?.gateOpenTime && (
                    <div className="text-xs text-gray-500">
                      Portões abrem: {event.ticketInfo.gateOpenTime}
                    </div>
                  )}
                </div>
              </div>
              {event.venue && (
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-prospere-red" />
                  <div>
                    <div className="text-sm text-gray-400">Local</div>
                    <div className="font-medium">{event.venue}</div>
                  </div>
                </div>
              )}
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-prospere-red" />
                <div>
                  <div className="text-sm text-gray-400">Ocupação do Camarote</div>
                  <div className="font-medium">{event.occupied}/{event.capacity} lugares</div>
                  <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                    <div
                      className="bg-prospere-red h-2 rounded-full"
                      style={{ width: `${(event.occupied / event.capacity) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Ações */}
          <Card className="bg-gray-900 border-gray-800">
            <CardHeader>
              <CardTitle>Ações</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full" asChild>
                <Link href={`/reservas?evento=${event.id}`}>
                  Reservar Camarote
                </Link>
              </Button>
              {event.ticketInfo?.officialLink && (
                <Button variant="outline" className="w-full border-gray-700" asChild>
                  <a href={event.ticketInfo.officialLink} target="_blank" rel="noopener noreferrer">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Comprar Ingressos
                  </a>
                </Button>
              )}
              <Button variant="outline" className="w-full border-gray-700" asChild>
                <Link href={`/admin/eventos/${event.id}/convites`}>
                  <Share2 className="h-4 w-4 mr-2" />
                  Enviar Convite VIP
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Preços de Ingressos */}
        {event.ticketInfo?.prices && (
          <Card className="bg-gray-900 border-gray-800 mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Ticket className="h-6 w-6 text-prospere-red" />
                Preços de Ingressos
              </CardTitle>
              <CardDescription>
                Preços oficiais por setor (meia entrada disponível conforme regulamentação)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {event.ticketInfo.prices.map((price, index) => (
                  <div
                    key={index}
                    className="border border-gray-800 rounded-lg p-4 bg-prospere-black"
                  >
                    <div className="font-semibold mb-2">{price.sector}</div>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Inteira:</span>
                        <span className="font-medium">{formatCurrency(price.inteira)}</span>
                      </div>
                      {price.meia && (
                        <div className="flex justify-between">
                          <span className="text-gray-400">Meia:</span>
                          <span className="font-medium">{formatCurrency(price.meia)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Faixa de preço para jogos */}
        {event.ticketInfo?.priceRange && (
          <Card className="bg-gray-900 border-gray-800 mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Ticket className="h-6 w-6 text-prospere-red" />
                Faixa de Preços
              </CardTitle>
              <CardDescription>
                Preços variam conforme setor e disponibilidade (editável pelo Admin)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="border border-gray-800 rounded-lg p-4 bg-prospere-black text-center">
                  <div className="text-sm text-gray-400 mb-1">Mínimo</div>
                  <div className="text-2xl font-bold">{formatCurrency(event.ticketInfo.priceRange.min)}</div>
                </div>
                <div className="border border-gray-800 rounded-lg p-4 bg-prospere-black text-center">
                  <div className="text-sm text-gray-400 mb-1">Médio</div>
                  <div className="text-2xl font-bold">{formatCurrency(event.ticketInfo.priceRange.average)}</div>
                </div>
                <div className="border border-gray-800 rounded-lg p-4 bg-prospere-black text-center">
                  <div className="text-sm text-gray-400 mb-1">Máximo</div>
                  <div className="text-2xl font-bold">{formatCurrency(event.ticketInfo.priceRange.max)}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
