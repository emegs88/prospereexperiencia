"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { formatCurrency, formatDate } from "@/lib/utils";
import { mockEvents, getEventById } from "@/lib/mock-data";
import { Event, UnitType, BuffetType, ReceptionType, ParkingType } from "@/types";
import { ArrowRight, ArrowLeft, Check, Trophy, Calendar, MapPin } from "lucide-react";
import Link from "next/link";

type Step = 1 | 2 | 3 | 4 | 5;

function ReservasContent() {
  const searchParams = useSearchParams();
  const eventoId = searchParams.get("evento");
  const experienciaId = searchParams.get("experiencia");
  const dataEvento = searchParams.get("data");
  
  const [step, setStep] = useState<Step>(1);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(
    eventoId ? getEventById(eventoId) || null : null
  );
  const [selectedExperiencia, setSelectedExperiencia] = useState<string | null>(experienciaId);
  const [guestCount, setGuestCount] = useState(1);
  const [unitType, setUnitType] = useState<UnitType>("consorcios");
  const [selectedPackages, setSelectedPackages] = useState({
    buffet: null as BuffetType | null,
    reception: null as ReceptionType | null,
    security: false,
    parking: null as ParkingType | null,
  });

  // Se for evento da Copa HB20, buscar eventos automobilismo
  useEffect(() => {
    if (eventoId === "copa-hb20") {
      const copaEvents = mockEvents.filter(e => e.type === "automobilismo");
      if (copaEvents.length > 0) {
        // Se tiver data específica, buscar por data
        if (dataEvento) {
          const eventByDate = copaEvents.find(e => {
            const eventDate = new Date(e.date);
            const searchDate = new Date(dataEvento.split("/").reverse().join("-"));
            return eventDate.toDateString() === searchDate.toDateString();
          });
          if (eventByDate) {
            setSelectedEvent(eventByDate);
          }
        } else {
          // Senão, pegar o primeiro evento futuro
          const futureEvent = copaEvents.find(e => e.date >= new Date());
          if (futureEvent) {
            setSelectedEvent(futureEvent);
          }
        }
      }
    }
  }, [eventoId, dataEvento]);

  const buffetPrices: Record<BuffetType, number> = {
    standard: 120,
    superior: 180,
    "show-day": 220,
    jogo: 150,
  };

  const receptionPrices: Record<ReceptionType, number> = {
    recepcionista: 800,
    balcao: 1200,
    supervisor: 2000,
  };

  const parkingPrices: Record<ParkingType, number> = {
    normal: 50,
    vvip: 150,
  };

  const calculateTotal = () => {
    let total = 0;
    
    if (selectedPackages.buffet) {
      total += buffetPrices[selectedPackages.buffet] * guestCount;
    }
    
    if (selectedPackages.reception) {
      total += receptionPrices[selectedPackages.reception];
    }
    
    if (selectedPackages.security) {
      total += 1500; // Custo fixo de segurança
    }
    
    if (selectedPackages.parking) {
      total += parkingPrices[selectedPackages.parking] * guestCount;
    }
    
    return total;
  };

  const handleNext = () => {
    if (step < 5) {
      setStep((step + 1) as Step);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((step - 1) as Step);
    }
  };

  const handleSubmit = () => {
    // Aqui integraria com API para criar reserva
    alert("Reserva enviada com sucesso! Você receberá o convite VIP por e-mail.");
  };

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">Reservar Experiência</h1>
          <p className="text-xl text-gray-400">
            Wizard premium - Configure sua experiência no Camarote Prospere
          </p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <div
                key={s}
                className={`flex-1 h-2 mx-1 rounded ${
                  s <= step ? "bg-prospere-red" : "bg-gray-700"
                }`}
              />
            ))}
          </div>
          <div className="flex justify-between text-sm text-gray-400">
            <span>Evento</span>
            <span>Convidados</span>
            <span>Objetivo</span>
            <span>Serviços</span>
            <span>Confirmação</span>
          </div>
        </div>

        {/* Step Content */}
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle>
              Passo {step} de 5:{" "}
              {step === 1 && "Escolher Evento"}
              {step === 2 && "Quantidade de Convidados"}
              {step === 3 && "Objetivo do Evento"}
              {step === 4 && "Serviços Premium"}
              {step === 5 && "Confirmação"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Step 1: Evento */}
            {step === 1 && (
              <div>
                {/* Banner Copa HB20 */}
                {selectedEvent?.type === "automobilismo" && (
                  <div className="mb-6 p-6 bg-gradient-to-br from-purple-900/30 to-prospere-black border-2 border-purple-500/30 rounded-lg">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center">
                        <Trophy className="h-6 w-6 text-purple-400" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-purple-300">Copa HB20 - Prospere Racing</h3>
                        <p className="text-sm text-gray-400">Experiências exclusivas com Rodrigo Silva #77</p>
                      </div>
                    </div>
                    <p className="text-gray-300 mb-4">
                      Evento selecionado: <span className="font-semibold text-white">{selectedEvent.name}</span>
                    </p>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(selectedEvent.date)} às {selectedEvent.time}</span>
                      <span className="mx-2">•</span>
                      <MapPin className="h-4 w-4" />
                      <span>{selectedEvent.venue}</span>
                    </div>
                  </div>
                )}
                
                <Label className="mb-4 block">
                  {selectedEvent?.type === "automobilismo" ? "Confirme o evento ou escolha outro" : "Selecione o evento"}
                </Label>
                <div className="grid gap-4">
                  {mockEvents
                    .filter((e) => e.date >= new Date())
                    .slice(0, 10)
                    .map((event) => (
                      <div
                        key={event.id}
                        className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                          selectedEvent?.id === event.id
                            ? "border-prospere-red bg-prospere-red/10"
                            : event.type === "automobilismo"
                            ? "border-purple-500/30 hover:border-purple-500/50 bg-purple-900/10"
                            : "border-gray-800 hover:border-gray-700"
                        }`}
                        onClick={() => setSelectedEvent(event)}
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <div className="flex items-center gap-2">
                              <div className="font-semibold">{event.name}</div>
                              {event.type === "automobilismo" && (
                                <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-xs font-medium">
                                  Copa HB20
                                </span>
                              )}
                            </div>
                            <div className="text-sm text-gray-400">
                              {formatDate(event.date)} às {event.time}
                            </div>
                            <div className="text-sm text-gray-500">{event.venue}</div>
                          </div>
                          <div className="text-sm text-gray-400">
                            {event.occupied}/{event.capacity} lugares
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* Step 2: Convidados */}
            {step === 2 && (
              <div>
                <Label htmlFor="guests" className="mb-4 block">
                  Quantidade de convidados (máximo {selectedEvent?.capacity || 21})
                </Label>
                <Input
                  id="guests"
                  type="number"
                  min="1"
                  max={selectedEvent?.capacity || 21}
                  value={guestCount}
                  onChange={(e) => setGuestCount(parseInt(e.target.value) || 1)}
                  className="max-w-xs"
                />
                <p className="text-sm text-gray-400 mt-2">
                  Capacidade do camarote: {selectedEvent?.capacity || 21} lugares
                </p>
              </div>
            )}

            {/* Step 3: Objetivo */}
            {step === 3 && (
              <div>
                <Label className="mb-4 block">Perfil do Evento</Label>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { value: "consorcios", label: "Prospere Consórcios", desc: "Captação e fechamento" },
                    { value: "imoveis", label: "Prospere Imóveis", desc: "Lançamentos e parcerias" },
                    { value: "esportes", label: "Prospere Esportes", desc: "Ativação e patrocínio" },
                    { value: "corporativo", label: "Corporativo", desc: "Evento interno" },
                  ].map((option) => (
                    <div
                      key={option.value}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        unitType === option.value
                          ? "border-prospere-red bg-prospere-red/10"
                          : "border-gray-800 hover:border-gray-700"
                      }`}
                      onClick={() => setUnitType(option.value as UnitType)}
                    >
                      <div className="font-semibold">{option.label}</div>
                      <div className="text-sm text-gray-400">{option.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 4: Serviços */}
            {step === 4 && (
              <div className="space-y-6">
                <div>
                  <Label className="mb-4 block">Buffet/Catering (por pessoa)</Label>
                  <Select
                    value={selectedPackages.buffet || ""}
                    onValueChange={(value) =>
                      setSelectedPackages({ ...selectedPackages, buffet: value as BuffetType })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o buffet" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="standard">
                        Standard - {formatCurrency(buffetPrices.standard)}/pessoa
                      </SelectItem>
                      <SelectItem value="superior">
                        Superior - {formatCurrency(buffetPrices.superior)}/pessoa
                      </SelectItem>
                      <SelectItem value="show-day">
                        Show Day - {formatCurrency(buffetPrices["show-day"])}/pessoa
                      </SelectItem>
                      <SelectItem value="jogo">
                        Jogo - {formatCurrency(buffetPrices.jogo)}/pessoa
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="mb-4 block">Recepção</Label>
                  <Select
                    value={selectedPackages.reception || ""}
                    onValueChange={(value) =>
                      setSelectedPackages({ ...selectedPackages, reception: value as ReceptionType })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione a recepção" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="recepcionista">
                        Recepcionista - {formatCurrency(receptionPrices.recepcionista)}
                      </SelectItem>
                      <SelectItem value="balcao">
                        Balcão - {formatCurrency(receptionPrices.balcao)}
                      </SelectItem>
                      <SelectItem value="supervisor">
                        Supervisor - {formatCurrency(receptionPrices.supervisor)}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="security"
                    checked={selectedPackages.security}
                    onChange={(e) =>
                      setSelectedPackages({ ...selectedPackages, security: e.target.checked })
                    }
                    className="w-4 h-4"
                  />
                  <Label htmlFor="security" className="cursor-pointer">
                    Segurança adicional - {formatCurrency(1500)}
                  </Label>
                </div>

                <div>
                  <Label className="mb-4 block">Estacionamento (por pessoa)</Label>
                  <Select
                    value={selectedPackages.parking || ""}
                    onValueChange={(value) =>
                      setSelectedPackages({ ...selectedPackages, parking: value as ParkingType })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o estacionamento" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="normal">
                        Normal - {formatCurrency(parkingPrices.normal)}/pessoa
                      </SelectItem>
                      <SelectItem value="vvip">
                        VVIP - {formatCurrency(parkingPrices.vvip)}/pessoa
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            {/* Step 5: Confirmação */}
            {step === 5 && selectedEvent && (
              <div className="space-y-6">
                <div className="p-4 bg-prospere-black rounded-lg border border-gray-800">
                  <h3 className="font-semibold mb-4">Resumo da Reserva</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Evento:</span>
                      <span className="font-medium">{selectedEvent.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Data:</span>
                      <span className="font-medium">{formatDate(selectedEvent.date)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Convidados:</span>
                      <span className="font-medium">{guestCount} pessoas</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Objetivo:</span>
                      <span className="font-medium capitalize">{unitType}</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-prospere-black rounded-lg border border-gray-800">
                  <h3 className="font-semibold mb-4">Serviços Selecionados</h3>
                  <div className="space-y-2 text-sm">
                    {selectedPackages.buffet && (
                      <div className="flex justify-between">
                        <span className="text-gray-400">Buffet ({selectedPackages.buffet}):</span>
                        <span>{formatCurrency(buffetPrices[selectedPackages.buffet] * guestCount)}</span>
                      </div>
                    )}
                    {selectedPackages.reception && (
                      <div className="flex justify-between">
                        <span className="text-gray-400">Recepção:</span>
                        <span>{formatCurrency(receptionPrices[selectedPackages.reception])}</span>
                      </div>
                    )}
                    {selectedPackages.security && (
                      <div className="flex justify-between">
                        <span className="text-gray-400">Segurança:</span>
                        <span>{formatCurrency(1500)}</span>
                      </div>
                    )}
                    {selectedPackages.parking && (
                      <div className="flex justify-between">
                        <span className="text-gray-400">Estacionamento:</span>
                        <span>{formatCurrency(parkingPrices[selectedPackages.parking] * guestCount)}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-4 bg-prospere-red/20 rounded-lg border border-prospere-red">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold">Total:</span>
                    <span className="text-2xl font-bold text-prospere-red">
                      {formatCurrency(calculateTotal())}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between pt-4 border-t border-gray-800">
              <Button
                variant="outline"
                onClick={handleBack}
                disabled={step === 1}
                className="border-gray-700"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Voltar
              </Button>
              {step < 5 ? (
                <Button onClick={handleNext} disabled={step === 1 && !selectedEvent}>
                  Próximo
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              ) : (
                <Button onClick={handleSubmit} className="bg-green-600 hover:bg-green-700">
                  <Check className="h-4 w-4 mr-2" />
                  Confirmar Reserva
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function ReservasPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Carregando...</div>}>
      <ReservasContent />
    </Suspense>
  );
}
