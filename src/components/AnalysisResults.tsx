import { motion } from 'framer-motion';
import { TrendingUp, Users, MessageCircle, Eye, Lightbulb, CheckCircle2, FileText, Tag } from 'lucide-react';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';

interface Metric {
  label: string;
  value: number;
  icon: React.ReactNode;
  color: string;
}

interface Suggestion {
  id: string;
  text: string;
  impact: 'high' | 'medium' | 'low';
}

interface DocumentInfo {
  format: string;
  pageCount?: number;
  fileSize: string;
}

interface AnalysisResultsProps {
  extractedText: string;
  isAnalyzing: boolean;
  documentInfo?: DocumentInfo | null;
}

export const AnalysisResults = ({ extractedText, isAnalyzing, documentInfo }: AnalysisResultsProps) => {
  // Analyze content type
  const analyzeContentType = (text: string) => {
    const lowerText = text.toLowerCase();
    const hasHashtags = text.includes('#');
    const hasEmojis = /[\u{1F300}-\u{1F9FF}]/u.test(text);
    const hasCallToAction = /visit|click|learn more|sign up|join|register|buy|shop/i.test(text);
    const wordCount = text.split(/\s+/).length;
    
    let contentType = 'General Post';
    let category = 'informational';
    let tone = 'neutral';
    
    if (lowerText.includes('announce') || lowerText.includes('launch') || lowerText.includes('new')) {
      contentType = 'Product Launch Announcement';
      category = 'promotional';
      tone = 'exciting';
    } else if (hasCallToAction && (lowerText.includes('offer') || lowerText.includes('discount'))) {
      contentType = 'Promotional Campaign';
      category = 'promotional';
      tone = 'persuasive';
    } else if (lowerText.includes('tips') || lowerText.includes('how to') || lowerText.includes('guide')) {
      contentType = 'Educational Content';
      category = 'educational';
      tone = 'informative';
    } else if (lowerText.includes('thank') || lowerText.includes('grateful') || lowerText.includes('appreciate')) {
      contentType = 'Engagement Post';
      category = 'community';
      tone = 'appreciative';
    }
    
    return {
      contentType,
      category,
      tone,
      wordCount,
      hasHashtags,
      hasEmojis,
      hasCallToAction,
      estimatedReadTime: Math.ceil(wordCount / 200)
    };
  };

  const contentAnalysis = extractedText ? analyzeContentType(extractedText) : null;

  // Mock metrics for demonstration
  const metrics: Metric[] = [
    {
      label: 'Engagement Score',
      value: 78,
      icon: <TrendingUp className="w-5 h-5" />,
      color: 'text-primary',
    },
    {
      label: 'Reach Potential',
      value: 85,
      icon: <Users className="w-5 h-5" />,
      color: 'text-accent',
    },
    {
      label: 'Interaction Rate',
      value: 72,
      icon: <MessageCircle className="w-5 h-5" />,
      color: 'text-primary',
    },
    {
      label: 'Visibility Score',
      value: 90,
      icon: <Eye className="w-5 h-5" />,
      color: 'text-accent',
    },
  ];

  const suggestions: Suggestion[] = [
    {
      id: '1',
      text: 'Add 2-3 relevant hashtags to increase discoverability',
      impact: 'high',
    },
    {
      id: '2',
      text: 'Include a call-to-action to boost engagement',
      impact: 'high',
    },
    {
      id: '3',
      text: 'Post during peak hours (6-9 PM) for maximum reach',
      impact: 'medium',
    },
    {
      id: '4',
      text: 'Consider adding emojis to make text more engaging',
      impact: 'medium',
    },
    {
      id: '5',
      text: 'Keep paragraphs shorter for better mobile readability',
      impact: 'low',
    },
  ];

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high':
        return 'bg-accent/10 text-accent border-accent/20';
      case 'medium':
        return 'bg-primary/10 text-primary border-primary/20';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  if (!extractedText && !isAnalyzing) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="space-y-6"
    >
      {/* Document Information */}
      {!isAnalyzing && documentInfo && (
        <Card className="p-6 bg-gradient-to-br from-accent/5 to-primary/5 backdrop-blur border-accent/20">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5 text-accent" />
            Document Information
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Format</p>
              <p className="text-lg font-semibold text-accent">{documentInfo.format}</p>
            </div>
            {documentInfo.pageCount && (
              <div>
                <p className="text-sm text-muted-foreground mb-1">Pages</p>
                <p className="text-lg font-semibold">{documentInfo.pageCount}</p>
              </div>
            )}
            <div>
              <p className="text-sm text-muted-foreground mb-1">File Size</p>
              <p className="text-lg font-semibold">{documentInfo.fileSize}</p>
            </div>
          </div>
        </Card>
      )}

      {/* Content Type Analysis */}
      {!isAnalyzing && extractedText && contentAnalysis && (
        <Card className="p-6 bg-gradient-to-br from-primary/5 to-accent/5 backdrop-blur border-primary/20">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Tag className="w-5 h-5 text-primary" />
            Content Analysis
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Content Type</p>
                <p className="text-lg font-semibold text-primary">{contentAnalysis.contentType}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Category</p>
                <Badge variant="secondary" className="capitalize">{contentAnalysis.category}</Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Tone</p>
                <Badge variant="outline" className="capitalize">{contentAnalysis.tone}</Badge>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Word Count</span>
                <span className="font-semibold">{contentAnalysis.wordCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Read Time</span>
                <span className="font-semibold">{contentAnalysis.estimatedReadTime} min</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Has Hashtags</span>
                <Badge variant={contentAnalysis.hasHashtags ? "default" : "secondary"}>
                  {contentAnalysis.hasHashtags ? 'Yes' : 'No'}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Has Emojis</span>
                <Badge variant={contentAnalysis.hasEmojis ? "default" : "secondary"}>
                  {contentAnalysis.hasEmojis ? 'Yes' : 'No'}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Call-to-Action</span>
                <Badge variant={contentAnalysis.hasCallToAction ? "default" : "secondary"}>
                  {contentAnalysis.hasCallToAction ? 'Yes' : 'No'}
                </Badge>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Extracted Text Preview */}
      <Card className="p-6 bg-gradient-to-br from-card to-card/50 backdrop-blur">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Eye className="w-5 h-5 text-primary" />
          Extracted Content
        </h3>
        <div className="bg-secondary/30 rounded-lg p-4 max-h-40 overflow-y-auto">
          <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
            {isAnalyzing ? (
              <span className="animate-pulse">Analyzing your content...</span>
            ) : (
              extractedText || 'Upload a document to see extracted content here.'
            )}
          </p>
        </div>
      </Card>

      {/* Metrics Grid */}
      {!isAnalyzing && extractedText && (
        <>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {metrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
              >
                <Card className="p-6 hover:shadow-lg transition-all duration-300 border-border/50 bg-gradient-to-br from-card to-card/50">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-2 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 ${metric.color}`}>
                      {metric.icon}
                    </div>
                    <span className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                      {metric.value}%
                    </span>
                  </div>
                  <p className="text-sm font-medium text-muted-foreground mb-2">
                    {metric.label}
                  </p>
                  <Progress value={metric.value} className="h-2" />
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Suggestions */}
          <Card className="p-6 bg-gradient-to-br from-card to-card/50 backdrop-blur">
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 rounded-lg bg-gradient-accent">
                <Lightbulb className="w-5 h-5 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-semibold">
                AI-Powered Suggestions
              </h3>
            </div>

            <div className="space-y-3">
              {suggestions.map((suggestion, index) => (
                <motion.div
                  key={suggestion.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.05 * index }}
                  className={`flex items-start gap-3 p-4 rounded-lg border ${getImpactColor(suggestion.impact)} transition-all hover:shadow-md`}
                >
                  <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm font-medium leading-relaxed">
                      {suggestion.text}
                    </p>
                    <span className="inline-block mt-2 text-xs font-semibold uppercase tracking-wide">
                      {suggestion.impact} Impact
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </>
      )}
    </motion.div>
  );
};
