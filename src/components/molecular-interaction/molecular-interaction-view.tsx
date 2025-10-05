"use client";

/**
 * @fileOverview A view component for inferring molecular interactions from omics data.
 * This component allows users to input omics data and uses AI to infer and explain potential interactions.
 *
 * @module components/molecular-interaction/molecular-interaction-view
 *
 * @component MolecularInteractionView
 * @description Renders an interface for the Molecular Interaction Inference tool. Users can
 * input omics data (or use sample data), run an analysis to infer interactions, and then
 * request a scientific justification for the AI's findings.
 *
 * @prop {void} - This component does not accept any props.
 *
 * @returns {React.ReactElement} The rendered molecular interaction view.
 */

import { inferMolecularInteractions, InferMolecularInteractionsOutput } from "@/ai/flows/infer-molecular-interactions";
import { explainableAIJustifications } from "@/ai/flows/explainable-ai-justifications";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Atom, Loader2, Sparkles, Wand } from "lucide-react";
import { useState } from "react";
import { Skeleton } from "../ui/skeleton";

const sampleOmicsData = `feature,sample1,sample2,sample3
gene_A,1.2,1.5,1.3
gene_B,-0.8,-1.0,-0.9
protein_X,2.5,2.8,2.6
protein_Y,0.1,0.0,-0.1`;

export function MolecularInteractionView() {
  const [omicsData, setOmicsData] = useState("");
  const [result, setResult] = useState<InferMolecularInteractionsOutput | null>(null);
  const [justification, setJustification] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingJustification, setLoadingJustification] = useState(false);
  const { toast } = useToast();

  /**
   * Handles the form submission to infer molecular interactions.
   * @param {FormData} formData - The form data containing the omics data.
   * @returns {Promise<void>}
   */
  const handleAction = async (formData: FormData) => {
    const data = formData.get('omicsData') as string;
    if (!data.trim()) {
        toast({
            title: "Input Required",
            description: "Please enter omics data to analyze.",
            variant: "destructive",
        });
        return;
    }
    setLoading(true);
    setResult(null);
    setJustification("");
    try {
      const res = await inferMolecularInteractions({ omicsData: data });
      setResult(res);
    } catch (error) {
        console.error(error);
        toast({
            title: "Error",
            description: "Failed to infer interactions. Please try again.",
            variant: "destructive",
        });
    } finally {
        setLoading(false);
    }
  };

  /**
   * Fetches a scientific justification for the inferred interactions from the AI.
   * @returns {Promise<void>}
   */
  const handleGetJustification = async () => {
    if (!result) return;
    setLoadingJustification(true);
    setJustification("");
    try {
        const { justification: newJustification } = await explainableAIJustifications({
            question: "What are the inferred molecular interactions from the provided omics data?",
            context: `The AI inferred the following interactions: ${result.inferredInteractions}`
        });
        setJustification(newJustification);
    } catch (error) {
        console.error(error);
        toast({
            title: "Error",
            description: "Failed to get justification. Please try again.",
            variant: "destructive",
        });
    } finally {
        setLoadingJustification(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline">
            <Atom className="text-primary"/>
            Molecular Interaction Inference
          </CardTitle>
          <CardDescription>
            Input omics data to infer novel molecular interactions that may occur under microgravity conditions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={handleAction} className="flex flex-col gap-4">
            <Textarea
              name="omicsData"
              placeholder="Enter Omics data as a CSV string..."
              className="h-48 font-code"
              value={omicsData}
              onChange={(e) => setOmicsData(e.target.value)}
              disabled={loading}
            />
            <div className="flex justify-between items-center">
                <Button variant="link" type="button" onClick={() => setOmicsData(sampleOmicsData)} disabled={loading}>
                    Load Sample Data
                </Button>
                <Button type="submit" className="w-full sm:w-auto" disabled={loading}>
                  {loading ? <Loader2 className="animate-spin" /> : <Sparkles />}
                  Infer Interactions
                </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {loading && (
        <Card>
            <CardHeader><CardTitle>Analyzing Data...</CardTitle></CardHeader>
            <CardContent className="space-y-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
            </CardContent>
        </Card>
      )}

      {result && !loading && (
        <Card>
          <CardHeader>
            <CardTitle>Inferred Interactions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="prose prose-invert max-w-none bg-card-foreground/5 p-4 rounded-md">
                <pre className="bg-transparent p-0 m-0"><code className="font-code">{result.inferredInteractions}</code></pre>
            </div>
            <Button onClick={handleGetJustification} disabled={loadingJustification}>
                {loadingJustification ? <Loader2 className="animate-spin" /> : <Wand />}
                Get Scientific Justification
            </Button>
          </CardContent>
        </Card>
      )}

      {loadingJustification && (
        <Card>
            <CardHeader><CardTitle>Generating Justification...</CardTitle></CardHeader>
            <CardContent className="space-y-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
            </CardContent>
        </Card>
      )}

      {justification && !loadingJustification && (
        <Card>
          <CardHeader>
            <CardTitle>AI-Generated Justification</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-invert max-w-none">
              <p>{justification}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
