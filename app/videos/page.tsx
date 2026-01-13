"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Pause, Volume2, VolumeX, Maximize, Loader2, Sparkles } from "lucide-react";
import Link from "next/link";

interface VideoItem {
  id: string;
  title: string;
  description: string;
  thumbnail?: string;
  src: string;
  duration?: string;
  category: "camarote" | "evento";
  date?: string;
  views?: number;
}

// Mock de vídeos (substitua pelos vídeos reais)
const mockVideos: VideoItem[] = [
  {
    id: "1",
    title: "Tour Virtual do Camarote Prospere",
    description: "Conheça o espaço exclusivo do Camarote Prospere no Allianz Parque",
    src: "/videos/camarote/tour-camarote.mp4",
    thumbnail: "/images/camarote/tour-thumb.jpg",
    duration: "3:45",
    category: "camarote",
    views: 1250,
  },
  {
    id: "2",
    title: "Show Bad Bunny - Camarote Prospere",
    description: "Highlights do show Bad Bunny no Allianz Parque",
    src: "/videos/eventos/bad-bunny-show.mp4",
    thumbnail: "/images/camarote/bad-bunny-thumb.jpg",
    duration: "5:20",
    category: "evento",
    date: "2026-02-20",
    views: 3420,
  },
  {
    id: "3",
    title: "Palmeiras x Santos - Experiência Premium",
    description: "Viva a experiência do clássico no Camarote Prospere",
    src: "/videos/eventos/palmeiras-santos.mp4",
    thumbnail: "/images/camarote/jogo-thumb.jpg",
    duration: "4:15",
    category: "evento",
    date: "2026-01-14",
    views: 2890,
  },
];

export default function VideosPage() {
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<"all" | "camarote" | "evento">("all");
  const videoRef = useRef<HTMLVideoElement>(null);

  const filteredVideos = filter === "all" 
    ? mockVideos 
    : mockVideos.filter(v => v.category === filter);

  const handleVideoSelect = (video: VideoItem) => {
    setSelectedVideo(video);
    setLoading(true);
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
      setLoading(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleProgress = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = value;
      setCurrentTime(value);
    }
  };

  const handleFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      }
    }
  };

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="h-8 w-8 text-prospere-red" />
            <h1 className="text-5xl font-bold">Galeria de Vídeos</h1>
          </div>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Experiências exclusivas do Camarote Prospere | Allianz Parque
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Player Principal */}
          <div className="lg:col-span-2">
            {selectedVideo ? (
              <Card className="bg-gray-900 border-gray-800 overflow-hidden">
                <CardHeader>
                  <CardTitle className="text-2xl">{selectedVideo.title}</CardTitle>
                  <CardDescription>{selectedVideo.description}</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="relative bg-prospere-black aspect-video group">
                    <video
                      ref={videoRef}
                      src={selectedVideo.src}
                      className="w-full h-full object-cover"
                      onTimeUpdate={handleTimeUpdate}
                      onLoadedMetadata={handleLoadedMetadata}
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                      onWaiting={() => setLoading(true)}
                      onCanPlay={() => setLoading(false)}
                      muted={isMuted}
                    />
                    
                    {/* Loading Overlay */}
                    {loading && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <Loader2 className="h-12 w-12 text-prospere-red animate-spin" />
                      </div>
                    )}

                    {/* Controls Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        {/* Progress Bar */}
                        <input
                          type="range"
                          min="0"
                          max={duration || 0}
                          value={currentTime}
                          onChange={handleProgress}
                          className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer mb-4 slider"
                        />
                        
                        {/* Controls */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={togglePlay}
                              className="text-white hover:bg-white/20"
                            >
                              {isPlaying ? (
                                <Pause className="h-5 w-5" />
                              ) : (
                                <Play className="h-5 w-5" />
                              )}
                            </Button>
                            
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={toggleMute}
                              className="text-white hover:bg-white/20"
                            >
                              {isMuted ? (
                                <VolumeX className="h-5 w-5" />
                              ) : (
                                <Volume2 className="h-5 w-5" />
                              )}
                            </Button>
                            
                            <span className="text-white text-sm">
                              {formatTime(currentTime)} / {formatTime(duration)}
                            </span>
                          </div>
                          
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={handleFullscreen}
                            className="text-white hover:bg-white/20"
                          >
                            <Maximize className="h-5 w-5" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="bg-gray-900 border-gray-800">
                <CardContent className="py-32 text-center">
                  <Play className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400">Selecione um vídeo para começar</p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Lista de Vídeos */}
          <div className="space-y-4">
            {/* Filtros */}
            <div className="flex gap-2 mb-4">
              <Button
                variant={filter === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter("all")}
              >
                Todos
              </Button>
              <Button
                variant={filter === "camarote" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter("camarote")}
              >
                Camarote
              </Button>
              <Button
                variant={filter === "evento" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter("evento")}
              >
                Eventos
              </Button>
            </div>

            {/* Video List */}
            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {filteredVideos.map((video) => (
                <Card
                  key={video.id}
                  className={`bg-gray-900 border-gray-800 cursor-pointer transition-all hover:border-prospere-red ${
                    selectedVideo?.id === video.id ? "border-prospere-red bg-gray-800" : ""
                  }`}
                  onClick={() => handleVideoSelect(video)}
                >
                  <CardContent className="p-0">
                    <div className="relative aspect-video bg-prospere-black">
                      {video.thumbnail ? (
                        <Image
                          src={video.thumbnail}
                          alt={video.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 400px"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
                          <Play className="h-8 w-8 text-gray-600" />
                        </div>
                      )}
                      {video.duration && (
                        <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                          {video.duration}
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold mb-1 line-clamp-2">{video.title}</h3>
                      <p className="text-sm text-gray-400 line-clamp-2 mb-2">{video.description}</p>
                      {video.views && (
                        <p className="text-xs text-gray-500">{video.views.toLocaleString()} visualizações</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* AI Features Section */}
        <Card className="bg-gradient-to-br from-gray-900 to-prospere-black border-gray-800 mt-12">
          <CardHeader>
            <div className="flex items-center gap-3">
              <Sparkles className="h-6 w-6 text-prospere-red" />
              <CardTitle>Recursos Inteligentes</CardTitle>
            </div>
            <CardDescription>
              Otimizações de performance e IA aplicada para melhor experiência
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-4 bg-prospere-black/50 rounded-lg border border-gray-800">
                <h4 className="font-semibold mb-2 text-prospere-red">Carregamento Inteligente</h4>
                <p className="text-sm text-gray-400">
                  Vídeos carregam sob demanda, otimizando uso de banda e performance
                </p>
              </div>
              <div className="p-4 bg-prospere-black/50 rounded-lg border border-gray-800">
                <h4 className="font-semibold mb-2 text-prospere-red">Qualidade Adaptativa</h4>
                <p className="text-sm text-gray-400">
                  Qualidade de vídeo ajustada automaticamente conforme conexão
                </p>
              </div>
              <div className="p-4 bg-prospere-black/50 rounded-lg border border-gray-800">
                <h4 className="font-semibold mb-2 text-prospere-red">Recomendações IA</h4>
                <p className="text-sm text-gray-400">
                  Vídeos sugeridos baseados no seu interesse e histórico
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
