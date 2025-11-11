import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Zap, Shield, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FileUpload } from '@/components/FileUpload';
import { AnalysisResults } from '@/components/AnalysisResults';
import { useToast } from '@/hooks/use-toast';
import * as pdfjsLib from 'pdfjs-dist';
import Tesseract from 'tesseract.js';

// Configure PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

interface UploadedFile {
  id: string;
  file: File;
  preview?: string;
}

interface DocumentInfo {
  format: string;
  pageCount?: number;
  fileSize: string;
}

const Index = () => {
  const [extractedText, setExtractedText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [documentInfo, setDocumentInfo] = useState<DocumentInfo | null>(null);
  const { toast } = useToast();

  const extractTextFromPDF = async (file: File): Promise<{ text: string; pageCount: number }> => {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    let fullText = '';
    
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items
        .map((item: any) => item.str)
        .join(' ');
      fullText += pageText + '\n\n';
    }
    
    return { text: fullText.trim(), pageCount: pdf.numPages };
  };

  const extractTextFromImage = async (file: File): Promise<string> => {
    const result = await Tesseract.recognize(file, 'eng', {
      logger: (m) => {
        if (m.status === 'recognizing text') {
          toast({
            title: "Processing Image...",
            description: `OCR Progress: ${Math.round(m.progress * 100)}%`,
          });
        }
      },
    });
    return result.data.text;
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  const handleFilesUpload = async (files: UploadedFile[]) => {
    if (files.length === 0) return;
    
    setIsAnalyzing(true);
    setExtractedText('');
    setDocumentInfo(null);
    
    try {
      const file = files[0].file;
      let extractedText = '';
      let docInfo: DocumentInfo;
      
      if (file.type === 'application/pdf') {
        const { text, pageCount } = await extractTextFromPDF(file);
        extractedText = text;
        docInfo = {
          format: 'PDF Document',
          pageCount,
          fileSize: formatFileSize(file.size),
        };
      } else if (file.type.startsWith('image/')) {
        extractedText = await extractTextFromImage(file);
        docInfo = {
          format: `Image (${file.type.split('/')[1].toUpperCase()})`,
          fileSize: formatFileSize(file.size),
        };
      } else {
        throw new Error('Unsupported file type');
      }

      setExtractedText(extractedText);
      setDocumentInfo(docInfo);
      setIsAnalyzing(false);
      
      toast({
        title: "Analysis Complete!",
        description: `Extracted ${extractedText.split(/\s+/).length} words from your ${docInfo.format}.`,
      });
    } catch (error) {
      setIsAnalyzing(false);
      toast({
        title: "Error",
        description: "Failed to extract text from the file. Please try again.",
        variant: "destructive",
      });
    }
  };

  const features = [
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: 'AI-Powered Analysis',
      description: 'Advanced algorithms analyze your content for maximum engagement',
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Instant Insights',
      description: 'Get actionable suggestions in seconds, not hours',
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'OCR Technology',
      description: 'Extract text from images and scanned documents with precision',
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Boost Engagement',
      description: 'Proven strategies to increase likes, shares, and comments',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-primary opacity-5 animate-gradient-shift bg-[length:200%_200%]" />
        
        <div className="container mx-auto px-4 py-16 md:py-24 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto mb-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-block mb-6"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-accent blur-2xl opacity-50 rounded-full animate-pulse-slow" />
                <div className="relative bg-gradient-accent p-4 rounded-2xl">
                  <Sparkles className="w-10 h-10 text-accent-foreground" />
                </div>
              </div>
            </motion.div>

            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent leading-tight">
              Social Media Content Analyzer
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Transform your social media strategy with AI-powered content analysis. 
              Upload documents, extract text, and get instant engagement optimization suggestions.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                variant="hero"
                size="lg"
                onClick={() => document.getElementById('upload-section')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Sparkles className="w-5 h-5" />
                Start Analyzing
              </Button>
              <Button variant="outline" size="lg">
                Learn More
              </Button>
            </div>
          </motion.div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className="group cursor-pointer"
                onClick={() => document.getElementById('upload-section')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <div className="h-full p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1">
                  <div className="p-3 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 text-primary w-fit mb-4 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Upload and Analysis Section */}
      <section id="upload-section" className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto space-y-12">
          <FileUpload onFilesUpload={handleFilesUpload} />
          <AnalysisResults 
            extractedText={extractedText} 
            isAnalyzing={isAnalyzing}
            documentInfo={documentInfo}
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-24">
        <div className="container mx-auto px-4 py-8">
          <p className="text-center text-sm text-muted-foreground">
            Created by Suraj Singh © 2025
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
