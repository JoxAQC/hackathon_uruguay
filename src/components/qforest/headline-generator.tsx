"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Bot, Loader2 } from 'lucide-react';
import metricsData from '@/data/metrics.json';
import { generateReforestationHeadline, GenerateReforestationHeadlineInput } from '@/ai/flows/generate-reforestation-headline';
import { useToast } from '@/hooks/use-toast';

export function HeadlineGenerator() {
  const [headline, setHeadline] = useState('');
  const [clientMission, setClientMission] = useState('To combat climate change and restore biodiversity through targeted, high-impact reforestation projects.');
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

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
      toast({
        title: "¡Titular Generado!",
        description: "La IA ha creado un nuevo titular para tu reporte.",
      });
    } catch (error) {
      console.error("Error generating headline:", error);
      toast({
        variant: "destructive",
        title: "Falló la Generación",
        description: "No se pudo generar un titular. Por favor, inténtalo de nuevo.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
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
          <div className="p-4 bg-secondary/50 rounded-lg border animate-in fade-in-50 duration-500">
            <p className="text-lg font-medium text-foreground text-center">"{headline}"</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
