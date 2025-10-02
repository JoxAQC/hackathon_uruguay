"use client";

import { useState, useEffect } from "react";
import { Progress } from "@/components/ui/progress";
import { Loader2 } from "lucide-react";

interface AnalysisProgressProps {
  onAnalysisComplete: () => void;
}

const statusMessages = [
  { progress: 10, message: "Inicializando motor de análisis..." },
  { progress: 25, message: "Preprocesando imágenes satelitales..." },
  { progress: 50, message: "Identificando zonas potenciales de reforestación..." },
  { progress: 75, message: "Calculando impacto de CO2 y métricas de costo..." },
  { progress: 90, message: "Optimizando patrones de uso de la tierra..." },
  { progress: 100, message: "Finalizando reporte y generando insights..." },
];

export function AnalysisProgress({ onAnalysisComplete }: AnalysisProgressProps) {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Preparando...");

  useEffect(() => {
    let messageIndex = 0;
    
    const interval = setInterval(() => {
      if (messageIndex < statusMessages.length) {
        const current = statusMessages[messageIndex];
        setProgress(current.progress);
        setStatus(current.message);
        messageIndex++;
      } else {
        clearInterval(interval);
        setTimeout(onAnalysisComplete, 500);
      }
    }, 800);

    return () => clearInterval(interval);
  }, [onAnalysisComplete]);

  return (
    <div className="flex flex-col items-center justify-center text-center p-8 min-h-[400px]">
      <h2 className="text-3xl font-headline mb-4">Paso 2: Análisis en Progreso</h2>
      <p className="text-muted-foreground mb-12 max-w-2xl">
        Nuestra IA está haciendo su magia. Esto puede tardar unos momentos. Por favor, espera mientras procesamos tu imagen y generamos tu reporte de reforestación personalizado.
      </p>

      <div className="w-full max-w-lg space-y-4">
        <Progress value={progress} className="h-4" />
        <div className="flex items-center justify-center text-lg font-medium text-primary">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          <p>{status}</p>
        </div>
      </div>
    </div>
  );
}
