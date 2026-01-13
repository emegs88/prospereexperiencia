"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Event as EventType } from "@/types";
import { formatDate } from "@/lib/utils";
import Link from "next/link";
import { Calendar as CalendarIcon, MapPin, Users } from "lucide-react";

interface CalendarProps {
  events: EventType[];
  onEventClick?: (event: EventType) => void;
}

const eventTypeColors: Record<string, string> = {
  jogo: "bg-green-500/20 border-green-500 text-green-400",
  show: "bg-purple-500/20 border-purple-500 text-purple-400",
  "prospere-invest": "bg-blue-500/20 border-blue-500 text-blue-400",
  "prospere-imoveis": "bg-yellow-500/20 border-yellow-500 text-yellow-400",
  "prospere-esportes": "bg-orange-500/20 border-orange-500 text-orange-400",
  corporativo: "bg-gray-500/20 border-gray-500 text-gray-400",
};

const eventTypeLabels: Record<string, string> = {
  jogo: "Jogo",
  show: "Show",
  "prospere-invest": "Prospere Invest",
  "prospere-imoveis": "Prospere Imóveis",
  "prospere-esportes": "Prospere Esportes",
  corporativo: "Corporativo",
};

export function Calendar({ events, onEventClick }: CalendarProps) {
  const [selectedMonth, setSelectedMonth] = useState(new Date());
  const [filter, setFilter] = useState<string>("all");

  const filteredEvents = filter === "all" 
    ? events 
    : events.filter(e => e.type === filter);

  // Group events by date
  const eventsByDate = filteredEvents.reduce((acc, event) => {
    const dateKey = formatDate(event.date).split(",")[0];
    if (!acc[dateKey]) acc[dateKey] = [];
    acc[dateKey].push(event);
    return acc;
  }, {} as Record<string, EventType[]>);

  // Mostrar todos os eventos ordenados por data
  const monthEvents = filteredEvents.sort((a, b) => {
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    return dateA - dateB;
  });

  return (
    <div className="space-y-6">
      {/* Filtros */}
      <div className="flex flex-wrap gap-2">
        <Button
          variant={filter === "all" ? "default" : "outline"}
          size="sm"
          onClick={() => setFilter("all")}
        >
          Todos
        </Button>
        {Object.entries(eventTypeLabels).map(([key, label]) => (
          <Button
            key={key}
            variant={filter === key ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter(key)}
          >
            {label}
          </Button>
        ))}
      </div>

      {/* Lista de Eventos */}
      <div className="grid gap-4">
        {monthEvents.length === 0 ? (
          <Card className="bg-gray-900 border-gray-800">
            <CardContent className="py-12 text-center text-gray-400">
              Nenhum evento encontrado para este período.
            </CardContent>
          </Card>
        ) : (
          monthEvents.map((event) => (
            <Card
              key={event.id}
              className="bg-gray-900 border-gray-800 hover:border-prospere-red transition-colors cursor-pointer"
              onClick={() => onEventClick?.(event)}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${eventTypeColors[event.type] || ""}`}>
                        {eventTypeLabels[event.type] || event.type}
                      </span>
                      <span className="text-sm text-gray-400">
                        {formatDate(event.date)} às {event.time}
                      </span>
                    </div>
                    <CardTitle className="text-xl mb-2">{event.name}</CardTitle>
                    {event.description && (
                      <p className="text-gray-400 text-sm mb-4">{event.description}</p>
                    )}
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      {event.venue && (
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {event.venue}
                        </div>
                      )}
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {event.occupied}/{event.capacity} lugares
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEventClick?.(event);
                    }}
                    asChild
                  >
                    <Link href={`/evento/${event.id}`}>Ver detalhes</Link>
                  </Button>
                </div>
              </CardHeader>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
