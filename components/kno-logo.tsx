"use client";

import Image from "next/image";
import { Zap } from "lucide-react";

interface KNOLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  showText?: boolean;
}

export function KNOLogo({ size = "md", className = "", showText = true }: KNOLogoProps) {
  const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-12 w-12",
    lg: "h-16 w-16"
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl"
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className={`relative ${sizeClasses[size]}`}>
        <Image
          src="/logos/kartodromo-nova-odessa/A8F60A2F-42E1-4AFA-836E-225FF66BAB94 2.PNG"
          alt="Kartódromo Nova Odessa - KNO"
          fill
          className="object-contain"
          sizes={size === "sm" ? "32px" : size === "md" ? "48px" : "64px"}
          priority={size === "lg"}
        />
      </div>
      {showText && (
        <div className="flex flex-col">
          <span className={`${textSizes[size]} font-bold text-white leading-tight`}>KNO</span>
          <span className="text-[10px] text-gray-400 leading-tight -mt-0.5">
            {size === "sm" ? "Kartódromo" : "Kartódromo Nova Odessa"}
          </span>
        </div>
      )}
    </div>
  );
}
