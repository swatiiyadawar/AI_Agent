"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  Copy, 
  Download, 
  RefreshCw,
  CheckCircle2,
  Brain,
  Code2
} from "lucide-react";

type PromptMode = "natural" | "structured";

interface Answer {
  question: string;
  answer: string;
}

export function PromptRefinementAssistant() {
  // Step management
  const [step, setStep] = useState<"input" | "questions" | "mode" | "result">("input");
  
  // Form data
  const [rawIdea, setRawIdea] = useState("");
  const [clarifyingQuestions, setClarifyingQuestions] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selectedMode, setSelectedMode] = useState<PromptMode>("natural");
  const [refinedPrompt, setRefinedPrompt] = useState("");
  
  // UI states
  const [isLoading, setIsLoading] = useState(false);
  const [isGeneratingQuestions, setIsGeneratingQuestions] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleStartRefinement = async () => {
    if (!rawIdea.trim()) {
      setError("Please enter your initial prompt idea");
      return;
    }
    
    setError("");
    setIsGeneratingQuestions(true);

    try {
      // Call API to generate clarifying questions
      const response = await fetch("/api/generateQuestions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          rawIdea,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate questions");
      }

      setClarifyingQuestions(data.questions);
      setStep("questions");
    } catch (err: any) {
      setError(err.message || "Failed to generate questions. Please try again.");
    } finally {
      setIsGeneratingQuestions(false);
    }
  };

  const handleAnswerChange = (question: string, answer: string) => {
    setAnswers((prev) => ({ ...prev, [question]: answer }));
  };

  const handleProceedToMode = () => {
    const unanswered = clarifyingQuestions.filter((q) => !answers[q]?.trim());
    if (unanswered.length > 0) {
      setError("Please answer all clarifying questions");
      return;
    }
    setError("");
    setStep("mode");
  };

  const handleGeneratePrompt = async () => {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/refinePrompt", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          rawIdea,
          answers,
          mode: selectedMode,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to refine prompt");
      }

      setRefinedPrompt(data.refinedPrompt);
      setStep("result");
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(refinedPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const handleDownload = () => {
    const extension = selectedMode === "structured" ? "json" : "txt";
    const blob = new Blob([refinedPrompt], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `refined-prompt-${Date.now()}.${extension}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setRawIdea("");
    setClarifyingQuestions([]);
    setAnswers({});
    setSelectedMode("natural");
    setRefinedPrompt("");
    setError("");
    setStep("input");
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2">
          <Sparkles className="size-8 text-primary" />
          <h1 className="text-4xl font-bold tracking-tight">
            Prompt Refinement Assistant
          </h1>
        </div>
        <p className="text-muted-foreground text-lg">
          Transform your ideas into world-class AI prompts
        </p>
      </div>

      {/* Progress Indicator */}
      <div className="flex items-center justify-center gap-2">
        <Badge variant={step === "input" ? "default" : "secondary"}>
          1. Initial Idea
        </Badge>
        <ArrowRight className="size-4 text-muted-foreground" />
        <Badge variant={step === "questions" ? "default" : "secondary"}>
          2. Clarify
        </Badge>
        <ArrowRight className="size-4 text-muted-foreground" />
        <Badge variant={step === "mode" ? "default" : "secondary"}>
          3. Choose Style
        </Badge>
        <ArrowRight className="size-4 text-muted-foreground" />
        <Badge variant={step === "result" ? "default" : "secondary"}>
          4. Refined Prompt
        </Badge>
      </div>

      {/* Error Display */}
      {error && (
        <Card className="border-destructive bg-destructive/10">
          <CardContent className="pt-6">
            <p className="text-destructive text-sm">{error}</p>
          </CardContent>
        </Card>
      )}

      {/* Step 1: Initial Prompt Input */}
      {step === "input" && (
        <Card>
          <CardHeader>
            <CardTitle>What do you want to create?</CardTitle>
            <CardDescription>
              Enter your initial prompt idea. Don't worry about being perfect – we'll refine it together.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              placeholder="Example: I want to create a marketing campaign for a new product..."
              value={rawIdea}
              onChange={(e) => setRawIdea(e.target.value)}
              rows={6}
              className="resize-none"
            />
            <Button 
              onClick={handleStartRefinement} 
              className="w-full" 
              size="lg"
              disabled={isGeneratingQuestions}
            >
              {isGeneratingQuestions ? (
                <>
                  <RefreshCw className="mr-2 size-4 animate-spin" />
                  Generating Questions...
                </>
              ) : (
                <>
                  Start Refinement
                  <ArrowRight className="ml-2 size-4" />
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Clarifying Questions */}
      {step === "questions" && (
        <Card>
          <CardHeader>
            <CardTitle>Let's clarify your needs</CardTitle>
            <CardDescription>
              Answer these AI-generated questions tailored to your specific idea.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {clarifyingQuestions.map((question, index) => (
              <div key={index} className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <span className="flex items-center justify-center size-6 rounded-full bg-primary text-primary-foreground text-xs">
                    {index + 1}
                  </span>
                  {question}
                </label>
                <Input
                  placeholder="Your answer..."
                  value={answers[question] || ""}
                  onChange={(e) => handleAnswerChange(question, e.target.value)}
                />
              </div>
            ))}
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => setStep("input")}
                className="flex-1"
              >
                <ArrowLeft className="mr-2 size-4" />
                Back
              </Button>
              <Button onClick={handleProceedToMode} className="flex-1">
                Continue
                <ArrowRight className="ml-2 size-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Mode Selection */}
      {step === "mode" && (
        <Card>
          <CardHeader>
            <CardTitle>Choose Output Style</CardTitle>
            <CardDescription>
              Select how you'd like your refined prompt to be formatted.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              {/* Natural Mode */}
              <button
                onClick={() => setSelectedMode("natural")}
                className={`relative p-6 rounded-lg border-2 transition-all text-left ${
                  selectedMode === "natural"
                    ? "border-primary bg-primary/5 shadow-md"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <div className="flex items-start gap-3">
                  <Brain className="size-8 text-primary mt-1" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">
                      🧠 Natural Prompt
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      A sophisticated, human-readable AI prompt with elegant phrasing
                      and natural flow. Perfect for ChatGPT and Claude.
                    </p>
                    <div className="text-xs text-muted-foreground space-y-1">
                      <div>✓ Natural language</div>
                      <div>✓ Engaging & clear</div>
                      <div>✓ Premium quality</div>
                    </div>
                  </div>
                  {selectedMode === "natural" && (
                    <CheckCircle2 className="size-5 text-primary absolute top-4 right-4" />
                  )}
                </div>
              </button>

              {/* Structured Mode */}
              <button
                onClick={() => setSelectedMode("structured")}
                className={`relative p-6 rounded-lg border-2 transition-all text-left ${
                  selectedMode === "structured"
                    ? "border-primary bg-primary/5 shadow-md"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <div className="flex items-start gap-3">
                  <Code2 className="size-8 text-primary mt-1" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">
                      🧩 Structured JSON
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      A well-formatted JSON structure with clearly defined sections.
                      Ideal for programmatic use and API integration.
                    </p>
                    <div className="text-xs text-muted-foreground space-y-1">
                      <div>✓ Valid JSON format</div>
                      <div>✓ Structured fields</div>
                      <div>✓ API-ready</div>
                    </div>
                  </div>
                  {selectedMode === "structured" && (
                    <CheckCircle2 className="size-5 text-primary absolute top-4 right-4" />
                  )}
                </div>
              </button>
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => setStep("questions")}
                className="flex-1"
                disabled={isLoading}
              >
                <ArrowLeft className="mr-2 size-4" />
                Back
              </Button>
              <Button
                onClick={handleGeneratePrompt}
                className="flex-1"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="mr-2 size-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    Generate Prompt
                    <Sparkles className="ml-2 size-4" />
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 4: Refined Prompt Result */}
      {step === "result" && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Your Refined Prompt</CardTitle>
                <CardDescription>
                  {selectedMode === "natural"
                    ? "Natural language prompt optimized for AI interaction"
                    : "Structured JSON prompt ready for programmatic use"}
                </CardDescription>
              </div>
              <Badge variant="secondary">
                {selectedMode === "natural" ? "Natural" : "JSON"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Refined Prompt Display */}
            <div className="relative">
              {selectedMode === "structured" ? (
                <pre className="p-6 rounded-lg border bg-muted/50 text-sm overflow-x-auto font-mono whitespace-pre-wrap break-words">
                  {JSON.stringify(JSON.parse(refinedPrompt), null, 2)}
                </pre>
              ) : (
                <div className="p-6 rounded-lg border bg-gradient-to-br from-muted/30 to-muted/50 shadow-sm">
                  <p className="text-base leading-relaxed text-foreground whitespace-pre-wrap break-words font-normal">
                    {refinedPrompt}
                  </p>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              <Button variant="outline" onClick={handleCopy} className="w-full">
                {copied ? (
                  <>
                    <CheckCircle2 className="mr-2 size-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="mr-2 size-4" />
                    Copy
                  </>
                )}
              </Button>
              <Button variant="outline" onClick={handleDownload} className="w-full">
                <Download className="mr-2 size-4" />
                Save
              </Button>
              <Button
                variant="outline"
                onClick={() => setStep("mode")}
                className="w-full"
              >
                <RefreshCw className="mr-2 size-4" />
                Regenerate
              </Button>
              <Button variant="outline" onClick={handleReset} className="w-full">
                <ArrowLeft className="mr-2 size-4" />
                New Prompt
              </Button>
            </div>

            {/* Edit Answers Option */}
            <Button
              variant="ghost"
              onClick={() => setStep("questions")}
              className="w-full text-muted-foreground"
            >
              ← Back to Edit Answers
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
