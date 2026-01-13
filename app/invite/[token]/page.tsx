"use client";

import { use, useState } from "react";
import { getEventByInviteToken, getGuestByInviteToken, mockGuests } from "@/lib/mock-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatDateTime } from "@/lib/utils";
import { QRCodeSVG } from "qrcode.react";
import { MapPin, Calendar, Clock, CheckCircle, Share2, Download } from "lucide-react";

interface PageProps {
  params: Promise<{ token: string }> | { token: string };
}

export default function InvitePage({ params }: PageProps) {
  // Handle both Promise and direct object for Next.js compatibility
  const resolvedParams = params instanceof Promise ? use(params) : params;
  const { token } = resolvedParams;
  const [confirmed, setConfirmed] = useState(false);
  
  // Tentar encontrar por token de evento primeiro
  const event = getEventByInviteToken(token);
  
  // Se não encontrar evento, tentar encontrar convidado
  const guest = event ? mockGuests.find(g => g.eventId === event.id) : getGuestByInviteToken(token);

  if (!event) {
    return (
      <div className="min-h-screen py-20 flex items-center justify-center bg-prospere-black">
        <Card className="bg-gray-900 border-gray-800">
          <CardContent className="py-12 text-center">
            <h2 className="text-2xl font-bold mb-4">Convite não encontrado</h2>
            <p className="text-gray-400 mb-6">Este link de convite não é válido ou expirou.</p>
            <Button asChild>
              <a href="/">Voltar para Home</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleConfirm = () => {
    setConfirmed(true);
    // Aqui você integraria com a API para confirmar presença
  };

  const handleShareWhatsApp = () => {
    const message = `Você está convidado(a) para viver uma experiência exclusiva no Camarote Prospere!\n\n${event.name}\n${formatDateTime(event.date)}\n${event.venue}\n\nConfirme sua presença: ${window.location.href}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="min-h-screen py-20 bg-prospere-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Premium */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 text-prospere-white">
            Você está convidado(a)
          </h1>
          <div className="h-1 w-24 bg-prospere-red mx-auto mb-6" />
          <h2 className="text-3xl font-semibold mb-2">{event.name}</h2>
          {guest && (
            <p className="text-lg text-gray-400">
              {guest.name}
              {guest.company && ` • ${guest.company}`}
            </p>
          )}
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* Informações principais */}
          <Card className="bg-gray-900 border-gray-800 md:col-span-2">
            <CardHeader>
              <CardTitle>Informações do Evento</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-start gap-4">
                <Calendar className="h-5 w-5 text-prospere-red mt-1" />
                <div>
                  <div className="text-sm text-gray-400 mb-1">Data e Hora</div>
                  <div className="font-medium text-lg">{formatDateTime(event.date)}</div>
                  <div className="text-sm text-gray-400 mt-1">
                    Início: {event.time}
                    {event.ticketInfo?.gateOpenTime && ` • Portões abrem: ${event.ticketInfo.gateOpenTime}`}
                  </div>
                </div>
              </div>

              {event.venue && (
                <div className="flex items-start gap-4">
                  <MapPin className="h-5 w-5 text-prospere-red mt-1" />
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Local</div>
                    <div className="font-medium">{event.venue}</div>
                    {event.venue === 'Allianz Parque' && (
                      <div className="text-sm text-gray-400 mt-2">
                        Av. Francisco Matarazzo, 1705 - Água Branca, São Paulo - SP
                      </div>
                    )}
                    {event.venue === 'Arena Barueri' && (
                      <div className="text-sm text-gray-400 mt-2">
                        Av. Sebastião Davino dos Reis, 672 - Jardim Belval, Barueri - SP
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Como chegar */}
              <div className="pt-4 border-t border-gray-800">
                <h3 className="font-semibold mb-3">Como chegar</h3>
                <div className="space-y-2 text-sm text-gray-400">
                  <p>
                    <strong className="text-white">Ponto de encontro:</strong> Recepção Prospere (editável)
                  </p>
                  <p>
                    <strong className="text-white">Chegada recomendada:</strong> 90 minutos antes do início
                  </p>
                  {event.venue === 'Allianz Parque' && (
                    <p>
                      <strong className="text-white">Portão sugerido:</strong> Portão Principal (editável)
                    </p>
                  )}
                </div>
              </div>

              {/* Horários */}
              {event.ticketInfo?.gateOpenTime && (
                <div className="pt-4 border-t border-gray-800">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Clock className="h-5 w-5 text-prospere-red" />
                    Horários
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Abertura dos portões:</span>
                      <span className="font-medium">{event.ticketInfo.gateOpenTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Início do evento:</span>
                      <span className="font-medium">{event.ticketInfo.eventStartTime || event.time}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Chegada recomendada:</span>
                      <span className="font-medium">90 min antes</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Acesso e itens */}
              <div className="pt-4 border-t border-gray-800">
                <h3 className="font-semibold mb-3">Acesso e Itens</h3>
                <div className="space-y-2 text-sm text-gray-400">
                  <p>
                    <strong className="text-white">Documento obrigatório:</strong> RG ou CNH (original ou cópia autenticada)
                  </p>
                  <p>
                    <strong className="text-white">Dress code:</strong> Esporte fino (padrão Prospere)
                  </p>
                  <p>
                    <strong className="text-white">Itens proibidos:</strong> Armas, objetos perfurantes, bebidas, alimentos (conforme regulamento do local)
                  </p>
                </div>
              </div>

              {/* Serviços Prospere */}
              <div className="pt-4 border-t border-gray-800">
                <h3 className="font-semibold mb-3">Serviços Prospere</h3>
                <div className="space-y-2 text-sm text-gray-400">
                  <p>• Buffet premium selecionado</p>
                  <p>• Recepção personalizada</p>
                  <p>• Estacionamento VIP (conforme disponibilidade)</p>
                  <p>• Concierge WhatsApp: +55 11 98765-0000</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* QR Code e Ações */}
          <Card className="bg-gray-900 border-gray-800">
            <CardHeader>
              <CardTitle>QR Code de Acesso</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-white p-4 rounded-lg flex justify-center">
                <QRCodeSVG value={token} size={200} />
              </div>
              
              <div className="space-y-3">
                <Button
                  className="w-full"
                  onClick={handleConfirm}
                  disabled={confirmed}
                >
                  {confirmed ? (
                    <>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Presença Confirmada
                    </>
                  ) : (
                    "Confirmar Presença"
                  )}
                </Button>
                
                <Button
                  variant="outline"
                  className="w-full border-gray-700"
                  onClick={handleShareWhatsApp}
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  Enviar para WhatsApp
                </Button>
                
                <Button
                  variant="outline"
                  className="w-full border-gray-700"
                  onClick={() => {
                    // Adicionar ao calendário (iCal)
                    const startDate = new Date(event.date);
                    const endDate = new Date(startDate);
                    endDate.setHours(endDate.getHours() + 3);
                    
                    const icsContent = [
                      'BEGIN:VCALENDAR',
                      'VERSION:2.0',
                      'BEGIN:VEVENT',
                      `DTSTART:${startDate.toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
                      `DTEND:${endDate.toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
                      `SUMMARY:${event.name}`,
                      `DESCRIPTION:${event.description || ''}`,
                      `LOCATION:${event.venue || ''}`,
                      'END:VEVENT',
                      'END:VCALENDAR'
                    ].join('\r\n');
                    
                    const blob = new Blob([icsContent], { type: 'text/calendar' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `${event.name.replace(/\s+/g, '_')}.ics`;
                    a.click();
                  }}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Adicionar ao Calendário
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Mapa (placeholder) */}
        {event.venue === 'Allianz Parque' && (
          <Card className="bg-gray-900 border-gray-800 mb-8">
            <CardHeader>
              <CardTitle>Localização</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-800 rounded-lg h-64 flex items-center justify-center text-gray-400">
                <div className="text-center">
                  <MapPin className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Mapa integrado (Google Maps)</p>
                  <a
                    href="https://maps.google.com/?q=Allianz+Parque+Sao+Paulo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-prospere-red hover:underline mt-2 inline-block"
                  >
                    Ver no Google Maps
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
