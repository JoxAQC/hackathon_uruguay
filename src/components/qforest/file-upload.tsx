"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { UploadCloud, FileImage, PlayCircle } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useToast } from "@/hooks/use-toast";

interface FileUploadProps {
  onStartAnalysis: () => void;
}

export function FileUpload({ onStartAnalysis }: FileUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const { toast } = useToast();
  const forestImage = PlaceHolderImages.find(img => img.id === 'reforestation-area');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (["image/png", "image/jpeg"].includes(selectedFile.type)) {
        setFile(selectedFile);
        toast({
          title: "Image Selected",
          description: `You have selected ${selectedFile.name}.`,
        });
      } else {
        toast({
          variant: "destructive",
          title: "Invalid File Type",
          description: "Please upload a .PNG or .JPG image.",
        });
      }
    }
  };

  return (
    <div className="flex flex-col items-center text-center p-4">
      <h2 className="text-3xl font-headline mb-2">Step 1: Upload Your Image</h2>
      <p className="text-muted-foreground mb-8 max-w-2xl">
        Select a satellite or drone image (.PNG, .JPG) of your area of interest. Our AI will analyze it to identify optimal reforestation zones.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        <div className="flex flex-col justify-center items-center gap-4">
          <label
            htmlFor="file-upload"
            className="relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-secondary/50 hover:bg-secondary"
          >
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground" />
              <p className="mb-2 text-sm text-muted-foreground">
                <span className="font-semibold">Click to upload</span> or drag and drop
              </p>
              <p className="text-xs text-muted-foreground">PNG or JPG</p>
            </div>
            <input id="file-upload" type="file" className="hidden" accept=".png,.jpg,.jpeg" onChange={handleFileChange} />
          </label>
          
          {file && (
            <div className="flex items-center gap-2 p-2 rounded-md bg-secondary text-secondary-foreground w-full">
              <FileImage className="w-5 h-5" />
              <span className="text-sm font-medium truncate">{file.name}</span>
            </div>
          )}
        </div>

        <Card className="overflow-hidden shadow-lg">
          <CardHeader>
            <CardTitle>Image Preview</CardTitle>
            <CardDescription>This is the area to be analyzed.</CardDescription>
          </CardHeader>
          {forestImage && (
             <div className="relative aspect-[4/3] w-full">
                <Image
                    src={forestImage.imageUrl}
                    alt={forestImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={forestImage.imageHint}
                />
            </div>
          )}
        </Card>
      </div>

      <Button
        size="lg"
        className="mt-12 group"
        onClick={onStartAnalysis}
        disabled={!file}
      >
        Start Analysis
        <PlayCircle className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
      </Button>
    </div>
  );
}
