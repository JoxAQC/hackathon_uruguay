"use client";

import { useState } from "react";
import { Leaf } from "lucide-react";
import { FileUpload } from "@/components/qforest/file-upload";
import { AnalysisProgress } from "@/components/qforest/analysis-progress";
import { ResultsDashboard } from "@/components/qforest/results-dashboard";
import { Card, CardContent } from "@/components/ui/card";

type Step = "upload" | "processing" | "results";

export default function Home() {
  const [step, setStep] = useState<Step>("upload");

  const handleStartAnalysis = () => {
    setStep("processing");
  };

  const handleAnalysisComplete = () => {
    setStep("results");
  };

  const handleRestart = () => {
    setStep("upload");
  };

  const renderStep = () => {
    switch (step) {
      case "upload":
        return <FileUpload onStartAnalysis={handleStartAnalysis} />;
      case "processing":
        return <AnalysisProgress onAnalysisComplete={handleAnalysisComplete} />;
      case "results":
        return <ResultsDashboard onRestart={handleRestart} />;
      default:
        return <FileUpload onStartAnalysis={handleStartAnalysis} />;
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-6xl mx-auto">
        <header className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-2">
            <Leaf className="w-10 h-10 text-primary" />
            <h1 className="text-5xl font-headline tracking-tight text-foreground">
              QForest
            </h1>
          </div>
          <p className="text-lg text-muted-foreground font-body">
            AI-Powered Reforestation Impact Analysis
          </p>
        </header>

        <Card className="w-full shadow-lg border-2 border-primary/10">
          <CardContent className="p-4 sm:p-8">
            {renderStep()}
          </CardContent>
        </Card>

        <footer className="text-center mt-8 text-sm text-muted-foreground">
          <p>
            Upload a satellite image to begin your reforestation analysis.
          </p>
        </footer>
      </div>
    </main>
  );
}
