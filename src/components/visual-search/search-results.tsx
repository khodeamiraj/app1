'use client';
import type { IdentifyPartByImageOutput } from "@/ai/flows/identify-part-by-image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { CheckCircle, HelpCircle, List, ThumbsDown, ThumbsUp, Wrench } from "lucide-react";

interface SearchResultsProps {
  result: IdentifyPartByImageOutput;
  onReset: () => void;
}

export function SearchResults({ result, onReset }: SearchResultsProps) {
  const { identification, qualityAssessment, suggestions } = result;
  const confidencePercentage = Math.round(identification.confidence * 100);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3 font-headline">
            <CheckCircle className="h-7 w-7 text-green-500" />
            Identification Result
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground">Identified Part</p>
            <p className="text-2xl font-bold text-primary">{identification.partName}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Confidence</p>
            <div className="flex items-center gap-2">
                <Progress value={confidencePercentage} className="w-full" />
                <span className="font-bold text-foreground">{confidencePercentage}%</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3 font-headline">
             {qualityAssessment.toLowerCase().includes("good") || qualityAssessment.toLowerCase().includes("excellent") ? <ThumbsUp className="h-6 w-6 text-blue-500" /> : <ThumbsDown className="h-6 w-6 text-amber-500" />}
            Quality Assessment
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-foreground">{qualityAssessment}</p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3 font-headline">
            <HelpCircle className="h-6 w-6 text-accent"/>
            Suggestions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
            <div>
                <h3 className="font-semibold flex items-center gap-2 mb-2"><List className="h-5 w-5"/>Similar Parts</h3>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    {suggestions.similarParts.map((part, i) => <li key={`similar-${i}`}>{part}</li>)}
                </ul>
            </div>
            <Separator />
            <div>
                <h3 className="font-semibold flex items-center gap-2 mb-2"><Wrench className="h-5 w-5"/>Repair Tools</h3>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    {suggestions.repairTools.map((tool, i) => <li key={`tool-${i}`}>{tool}</li>)}
                </ul>
            </div>
        </CardContent>
      </Card>

      <Button onClick={onReset} className="w-full" variant="outline">
        Search Another Part
      </Button>
    </div>
  );
}
