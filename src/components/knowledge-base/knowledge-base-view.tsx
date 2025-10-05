"use client";

import { augmentScientificUnderstanding } from "@/ai/flows/augment-scientific-understanding";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { BrainCircuit, Loader2, Sparkles } from "lucide-react";
import { useState } from "react";

export function KnowledgeBaseView() {
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleAction = async (formData: FormData) => {
    const question = formData.get('question') as string;
    if (!question.trim()) {
        toast({
            title: "Input Required",
            description: "Please enter a scientific question.",
            variant: "destructive",
        });
        return;
    }
    setLoading(true);
    setResult("");
    try {
        const { answer } = await augmentScientificUnderstanding({ question });
        setResult(answer);
    } catch (error) {
        console.error(error);
        toast({
            title: "Error",
            description: "Failed to get an answer from the AI. Please try again.",
            variant: "destructive",
        });
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline">
            <BrainCircuit className="text-primary"/>
            AI Knowledge Base
          </CardTitle>
          <CardDescription>
            Leverage Retrieval-Augmented Generation (RAG) to ask complex scientific questions. The AI will provide evidence-based answers.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={handleAction} className="flex flex-col sm:flex-row items-center gap-2">
            <Input
              name="question"
              placeholder="e.g., What are the effects of microgravity on plant cell walls?"
              className="flex-grow"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              disabled={loading}
            />
            <Button type="submit" className="w-full sm:w-auto" disabled={loading}>
              {loading ? <Loader2 className="animate-spin" /> : <Sparkles />}
              Ask AI
            </Button>
          </form>
        </CardContent>
      </Card>

      {loading && (
        <Card>
          <CardHeader>
            <CardTitle>AI Is Thinking...</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </CardContent>
        </Card>
      )}

      {result && !loading && (
        <Card>
          <CardHeader>
            <CardTitle>Scientific Answer</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-invert max-w-none">
              <p>{result}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
