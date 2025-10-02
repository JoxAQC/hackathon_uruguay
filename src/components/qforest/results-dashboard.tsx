"use client";

import * as React from 'react';
import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, RefreshCw } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import metricsData from '@/data/metrics.json';
import { useToast } from '@/hooks/use-toast';
import { HeadlineGenerator } from '@/components/qforest/headline-generator';
import { MetricsChart } from '@/components/qforest/metrics-chart';
import { ResultsChatbot } from '@/components/qforest/results-chatbot';


interface ResultsDashboardProps {
  onRestart: () => void;
}

export function ResultsDashboard({ onRestart }: ResultsDashboardProps) {
  const { toast } = useToast();
  const forestImage = PlaceHolderImages.find(img => img.id === 'reforestation-area');

  const handleExportCsv = () => {
    const headers = ["Metric", "Value", "Unit"];
    const rows = [
      ["Total Cost", metricsData.totalCost, "USD"],
      ["Potential CO2 Impact", metricsData.potentialCO2Impact, "Tons"],
      ["Optimized Areas", metricsData.optimizedAreas, "Areas"],
      ["Efficiency", metricsData.efficiency, "%"]
    ];

    let csvContent = "data:text/csv;charset=utf-8," 
      + [headers, ...rows].map(e => e.join(",")).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "qforest_metrics.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast({
      title: "Export Successful",
      description: "Your metrics have been downloaded as a CSV file.",
    });
  };

  return (
    <div className="p-4">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
        <div>
          <h2 className="text-3xl font-headline">Paso 3: Tu Reporte de Reforestación</h2>
          <p className="text-muted-foreground">Aquí están los resultados de tu análisis.</p>
        </div>
        <div className="flex gap-2 mt-4 sm:mt-0">
          <Button variant="outline" onClick={onRestart} className="bg-background">
            <RefreshCw className="mr-2 h-4 w-4" />
            Comenzar de Nuevo
          </Button>
          <Button size="lg" className="shadow-md" onClick={handleExportCsv}>
            <Download className="mr-2 h-5 w-5" />
            Descargar (CSV)
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 space-y-8">
          <Card className="shadow-lg bg-card">
            <CardHeader>
              <CardTitle>Mapa Procesado</CardTitle>
              <CardDescription>Las áreas resaltadas están optimizadas para la reforestación.</CardDescription>
            </CardHeader>
            <CardContent>
              {forestImage && (
                <div className="relative aspect-video rounded-lg overflow-hidden border">
                  <Image
                    src={forestImage.imageUrl}
                    alt={forestImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={forestImage.imageHint}
                  />
                  <div className="absolute inset-0 bg-primary/30 mix-blend-multiply" />
                   {/* Mocked highlighted areas */}
                  <div className="absolute top-[20%] left-[15%] w-[25%] h-[30%] bg-accent/40 rounded-full blur-md animate-pulse"></div>
                  <div className="absolute bottom-[10%] right-[10%] w-[35%] h-[40%] bg-accent/30 rounded-2xl blur-lg animate-pulse delay-500"></div>
                </div>
              )}
            </CardContent>
          </Card>
          
          <HeadlineGenerator />

        </div>

        <div className="lg:col-span-2 space-y-6">
          <Card className="shadow-lg bg-card">
            <CardHeader>
              <CardTitle>Métricas Clave</CardTitle>
              <CardDescription>Estimaciones de impacto y costo.</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
             <MetricsChart data={metricsData} />
            </CardContent>
          </Card>
          
          <ResultsChatbot />
          
        </div>
      </div>
    </div>
  );
}
