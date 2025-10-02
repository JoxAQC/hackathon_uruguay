"use client";

import * as React from 'react';
import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { DollarSign, Wind, Map, TrendingUp, Download, RefreshCw, Bot, Loader2 } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import metricsData from '@/data/metrics.json';
import { generateReforestationHeadline, GenerateReforestationHeadlineInput } from '@/ai/flows/generate-reforestation-headline';
import { useToast } from '@/hooks/use-toast';

interface ResultsDashboardProps {
  onRestart: () => void;
}

export function ResultsDashboard({ onRestart }: ResultsDashboardProps) {
  const [headline, setHeadline] = useState('');
  const [clientMission, setClientMission] = useState('To combat climate change and restore biodiversity through targeted, high-impact reforestation projects.');
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const forestImage = PlaceHolderImages.find(img => img.id === 'reforestation-area');

  const handleGenerateHeadline = async () => {
    setIsGenerating(true);
    setHeadline('');
    try {
      const input: GenerateReforestationHeadlineInput = {
        ...metricsData,
        clientMission,
      };
      const result = await generateReforestationHeadline(input);
      setHeadline(result.headline);
    } catch (error) {
      console.error("Error generating headline:", error);
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "Could not generate a headline. Please try again.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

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

  const formatCurrency = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
  const formatNumber = (value: number) => new Intl.NumberFormat('en-US').format(value);

  return (
    <div className="p-4">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
        <div>
          <h2 className="text-3xl font-headline">Paso 3: Tu Reporte de Reforestación</h2>
          <p className="text-muted-foreground">Aquí están los resultados de tu análisis.</p>
        </div>
        <Button variant="outline" onClick={onRestart} className="mt-4 sm:mt-0 bg-background">
          <RefreshCw className="mr-2 h-4 w-4" />
          Comenzar Nuevo Análisis
        </Button>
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

          <Card className="shadow-lg bg-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Bot className="mr-2 h-6 w-6 text-primary"/> Titular Potenciado por IA
              </CardTitle>
              <CardDescription>Genera un titular personalizado para tu reporte basado en la misión del cliente.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="client-mission" className="font-semibold">Misión del Cliente</Label>
                <Textarea
                  id="client-mission"
                  value={clientMission}
                  onChange={(e) => setClientMission(e.target.value)}
                  placeholder="Introduce la misión ambiental de tu organización..."
                  className="mt-2 bg-secondary/40"
                />
              </div>
              <Button onClick={handleGenerateHeadline} disabled={isGenerating}>
                {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4" />}
                Generar Titular
              </Button>
              {headline && (
                <div className="p-4 bg-secondary/50 rounded-lg border">
                  <p className="text-lg font-medium text-foreground text-center">"{headline}"</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <Card className="shadow-lg bg-card">
            <CardHeader>
              <CardTitle>Métricas Clave</CardTitle>
              <CardDescription>Estimaciones de impacto y costo.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <MetricCard icon={<DollarSign/>} title="Costo Total" value={formatCurrency(metricsData.totalCost)} />
              <MetricCard icon={<Wind/>} title="Impacto CO2" value={`${formatNumber(metricsData.potentialCO2Impact)} tons`} />
              <MetricCard icon={<Map/>} title="Áreas Optimizadas" value={formatNumber(metricsData.optimizedAreas)} />
              <MetricCard icon={<TrendingUp/>} title="Eficiencia" value={`${metricsData.efficiency}%`} />
            </CardContent>
          </Card>
          <Button size="lg" className="w-full" onClick={handleExportCsv}>
            <Download className="mr-2 h-5 w-5" />
            Descargar Métricas (CSV)
          </Button>
        </div>
      </div>
    </div>
  );
}

const MetricCard = ({ icon, title, value }: { icon: React.ReactNode; title: string; value: string }) => (
  <Card className="flex flex-col items-center justify-center p-4 text-center bg-secondary/30 hover:bg-secondary/50 transition-colors">
    <div className="text-primary mb-2">{React.cloneElement(icon as React.ReactElement, { className: 'h-8 w-8' })}</div>
    <p className="text-sm font-semibold text-muted-foreground">{title}</p>
    <p className="text-2xl font-bold text-foreground">{value}</p>
  </Card>
);
