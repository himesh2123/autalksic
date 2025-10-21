import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Upload as UploadIcon, Image as ImageIcon, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Upload = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleFileSelect = (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast({
        title: "Invalid file type",
        description: "Please upload an image file (JPG, PNG, etc.)",
        variant: "destructive",
      });
      return;
    }

    setSelectedFile(file);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file) handleFileSelect(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setIsAnalyzing(true);
    
    // Simulate API call
    setTimeout(() => {
      const mockPercentage = Math.floor(Math.random() * 100);
      navigate("/result", { 
        state: { 
          percentage: mockPercentage,
          imageName: selectedFile.name 
        } 
      });
    }, 2500);
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="container mx-auto max-w-2xl">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Upload Image for Analysis
          </h1>
          <p className="text-lg text-muted-foreground">
            Upload a photo to begin the ASD likelihood estimation
          </p>
        </div>

        <div className="bg-card rounded-3xl p-8 md:p-12 shadow-card animate-slide-up">
          {!previewUrl ? (
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              className={`border-2 border-dashed rounded-2xl p-12 text-center transition-smooth ${
                isDragging
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <div className="flex flex-col items-center gap-4">
                <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center">
                  <UploadIcon className="w-10 h-10 text-white" />
                </div>
                <div>
                  <p className="text-lg font-medium mb-2">
                    Drag and drop your image here
                  </p>
                  <p className="text-sm text-muted-foreground mb-4">
                    or click to browse
                  </p>
                </div>
                <label htmlFor="file-upload">
                  <Button
                    variant="outline"
                    className="rounded-full"
                    onClick={() => document.getElementById("file-upload")?.click()}
                  >
                    <ImageIcon className="w-4 h-4 mr-2" />
                    Choose File
                  </Button>
                </label>
                <input
                  id="file-upload"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFileSelect(file);
                  }}
                />
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="relative rounded-2xl overflow-hidden shadow-card">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="w-full h-auto max-h-96 object-contain bg-muted"
                />
              </div>
              
              <div className="flex gap-4">
                <Button
                  variant="outline"
                  className="flex-1 rounded-full"
                  onClick={() => {
                    setSelectedFile(null);
                    setPreviewUrl(null);
                  }}
                  disabled={isAnalyzing}
                >
                  Choose Different Image
                </Button>
                
                <Button
                  className="flex-1 gradient-primary text-white rounded-full font-semibold shadow-soft hover:scale-105 transition-smooth"
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    "Analyze Image"
                  )}
                </Button>
              </div>
            </div>
          )}
        </div>

        {isAnalyzing && (
          <div className="mt-8 text-center animate-pulse-soft">
            <p className="text-muted-foreground">
              Our AI is carefully analyzing the image...
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Upload;
