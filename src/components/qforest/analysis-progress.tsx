"use client";

import { useState, useEffect } from "react";
import { Progress } from "@/components/ui/progress";
import { Loader2 } from "lucide-react";

interface AnalysisProgressProps {
  onAnalysisComplete: () => void;
}

const statusMessages = [
  { progress: 10, message: "Initializing analysis engine..." },
  { progress: 25, message: "Preprocessing satellite imagery..." },
  { progress: 50, message: "Identifying potential reforestation zones..." },
  { progress: 75, message: "Calculating CO2 impact and cost metrics..." },
  { progress: 90, message: "Optimizing land usage patterns..." },
  { progress: 100, message: "Finalizing report and generating insights..." },
];

export function AnalysisProgress({ onAnalysisComplete }: AnalysisProgressProps) {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Preparing...");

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
      <h2 className="text-3xl font-headline mb-4">Step 2: Analysis in Progress</h2>
      <p className="text-muted-foreground mb-12 max-w-2xl">
        Our AI is working its magic. This may take a few moments. Please wait while we process your image and generate your custom reforestation report.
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
