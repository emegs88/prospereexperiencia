import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building2, Home, Trophy, ArrowRight } from "lucide-react";

export default function HubPage() {
  const hubs = [
    {
      id: "consorcios",
      name: "Prospere Consórcios",
      icon: Building2,
      description: "Fechamento de negócios, captação de investidores e grandes cotas",
      href: "/hub/consorcios",
      color: "text-blue-400",
      bgColor: "bg-blue-500/20",
      borderColor: "border-blue-500",
    },
    {
      id: "imoveis",
      name: "Prospere Imóveis",
      icon: Home,
      description: "Captação de imóveis premium, lançamentos e parcerias estratégicas",
      href: "/hub/imoveis",
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/20",
      borderColor: "border-yellow-500",
    },
    {
      id: "esportes",
      name: "Prospere Esportes",
      icon: Trophy,
      description: "Ativação de marca, network com atletas e oportunidades de patrocínio",
      href: "/hub/esportes",
      color: "text-green-400",
      bgColor: "bg-green-500/20",
      borderColor: "border-green-500",
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">Prospere Hub</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Conheça as unidades do ecossistema Prospere e suas integrações com o Camarote
          </p>
        </div>

        {/* Hubs */}
        <div className="grid md:grid-cols-3 gap-8">
          {hubs.map((hub) => {
            // Mapear logos por ID do hub
            const logoMap: Record<string, string> = {
              "consorcios": "/logos/IMG_6474.PNG",
              "imoveis": "/logos/IMG_C0378B3FA778-1.jpeg",
              "esportes": "/logos/IMG_DE36DDAFF003-1.jpeg",
            };
            const logoPath = logoMap[hub.id] || null;
            
            return (
              <Card
                key={hub.id}
                className={`bg-gray-900 border-gray-800 hover:border-prospere-red transition-colors cursor-pointer group`}
              >
                <Link href={hub.href}>
                  <CardHeader>
                    <div className="w-24 h-24 rounded-lg bg-prospere-black/50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform border border-gray-800 group-hover:border-prospere-red/50 overflow-hidden">
                      {logoPath ? (
                        <div className="relative w-full h-full">
                          <Image
                            src={logoPath}
                            alt={hub.name}
                            fill
                            className="object-contain p-2"
                            sizes="96px"
                          />
                        </div>
                      ) : (
                        <hub.icon className={`h-12 w-12 ${hub.color}`} />
                      )}
                    </div>
                    <CardTitle className="text-2xl mb-2">{hub.name}</CardTitle>
                    <CardDescription className="text-gray-400">
                      {hub.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="outline" className="w-full border-gray-700 group-hover:border-prospere-red">
                      Saiba mais
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Link>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
