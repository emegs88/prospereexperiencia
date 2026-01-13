"use client";

import { Calendar } from "@/components/calendar";
import { mockEvents } from "@/lib/mock-data";
import { Event } from "@/types";
import { useRouter } from "next/navigation";

export default function AgendaPage() {
  const router = useRouter();

  const handleEventClick = (event: Event) => {
    router.push(`/evento/${event.id}`);
  };

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">Agenda 2026</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Calendário completo de eventos no Camarote Prospere | Allianz Parque
          </p>
        </div>

        {/* Calendário */}
        <Calendar events={mockEvents} onEventClick={handleEventClick} />
      </div>
    </div>
  );
}
