import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Upload, FileText, CheckCircle2, AlertCircle } from "lucide-react";
import reportPreview from "@/assets/report-preview.png";

const ReportSection = () => {
  const [uploadState, setUploadState] = useState<"idle" | "uploading" | "success" | "error">("idle");
  const [fileName, setFileName] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    setFileName(file.name);
    setUploadState("uploading");
    // Simulate upload
    setTimeout(() => {
      if (file.size > 20 * 1024 * 1024) {
        setUploadState("error");
      } else {
        setUploadState("success");
      }
    }, 2000);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const resetUpload = () => {
    setUploadState("idle");
    setFileName("");
  };

  return (
    <section id="reports" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Report Preview */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-primary/5 blur-xl" />
            <img
              src={reportPreview}
              alt="AKKANO relationship report preview showing compatibility scores and analysis"
              className="relative z-10 w-full max-w-lg mx-auto rounded-2xl shadow-2xl"
            />
          </div>

          {/* Upload Section */}
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">Upload & Analyze</p>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground">
              Upload Your Report for Instant Analysis
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Upload your StrongStrength assessment report and our AI will analyze your compatibility scores, 
              identify key complementarities, and highlight growth areas within minutes.
            </p>

            {/* Upload Area */}
            <div
              className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 cursor-pointer ${
                dragOver
                  ? "border-accent bg-accent/5 scale-[1.02]"
                  : uploadState === "success"
                  ? "border-primary bg-primary/5"
                  : uploadState === "error"
                  ? "border-destructive bg-destructive/5"
                  : "border-border hover:border-accent/50 hover:bg-muted/50"
              }`}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => uploadState === "idle" && fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept=".pdf,.doc,.docx"
                onChange={handleFileInput}
              />

              {uploadState === "idle" && (
                <>
                  <Upload className="w-10 h-10 mx-auto text-muted-foreground mb-3" />
                  <p className="font-medium text-foreground mb-1">Drag & drop your report here</p>
                  <p className="text-sm text-muted-foreground">or click to browse (PDF, DOC, DOCX)</p>
                </>
              )}

              {uploadState === "uploading" && (
                <>
                  <div className="w-10 h-10 mx-auto mb-3 border-3 border-accent/30 border-t-accent rounded-full animate-spin" />
                  <p className="font-medium text-foreground mb-1">Uploading {fileName}...</p>
                  <div className="w-48 mx-auto h-2 bg-muted rounded-full overflow-hidden mt-2">
                    <div className="h-full bg-accent rounded-full animate-pulse" style={{ width: "70%" }} />
                  </div>
                </>
              )}

              {uploadState === "success" && (
                <>
                  <CheckCircle2 className="w-10 h-10 mx-auto text-primary mb-3" />
                  <p className="font-medium text-foreground mb-1">Report uploaded successfully!</p>
                  <p className="text-sm text-muted-foreground">{fileName}</p>
                  <Button variant="hero" size="sm" className="mt-4 rounded-xl">
                    View Analysis
                  </Button>
                </>
              )}

              {uploadState === "error" && (
                <>
                  <AlertCircle className="w-10 h-10 mx-auto text-destructive mb-3" />
                  <p className="font-medium text-foreground mb-1">Upload failed</p>
                  <p className="text-sm text-muted-foreground mb-3">File too large. Max 20MB allowed.</p>
                  <Button variant="outline" size="sm" onClick={resetUpload} className="rounded-xl">
                    Try Again
                  </Button>
                </>
              )}
            </div>

            {/* Report Highlights */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Common Ground", value: "1", color: "bg-primary/20" },
                { label: "Complementarities", value: "13", color: "bg-accent/15" },
                { label: "Conflict Zones", value: "5", color: "bg-destructive/15" },
              ].map((item) => (
                <div key={item.label} className={`${item.color} rounded-xl p-4 text-center`}>
                  <p className="text-2xl font-bold text-foreground">{item.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReportSection;
