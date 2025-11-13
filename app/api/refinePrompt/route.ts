import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * API endpoint to refine prompts using OpenAI
 * Supports both Natural and Structured JSON output modes
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { rawIdea, answers, mode } = body;

    // Validate inputs
    if (!rawIdea || !answers || !mode) {
      return NextResponse.json(
        { error: "Missing required fields: rawIdea, answers, or mode" },
        { status: 400 }
      );
    }

    if (!["natural", "structured"].includes(mode)) {
      return NextResponse.json(
        { error: "Invalid mode. Must be 'natural' or 'structured'" },
        { status: 400 }
      );
    }

    // Validate OpenAI API key
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "OpenAI API key not configured" },
        { status: 500 }
      );
    }

    // Build system message based on mode
    const systemMessage =
      mode === "natural"
        ? `You are an expert AI prompt engineer. Rewrite the user's raw idea and clarifying answers into a sophisticated, detailed, and effective AI prompt in natural English. Make it engaging, clear, and directly usable in ChatGPT or Claude. The prompt should be:
- Crystal clear in its objective
- Rich with context and specific details
- Professionally worded yet accessible
- Optimized for AI comprehension
- Action-oriented and precise

Focus on creating a premium, world-class prompt that maximizes the likelihood of getting excellent results from an AI model.`
        : `You are an expert AI system designer. Rewrite the user's raw idea and answers into a detailed, professional JSON prompt structure suitable for programmatic AI input. The JSON must be strictly valid and well-formatted with the following structure:

{
  "goal": "Clear, concise statement of what the user wants to achieve",
  "context": "Relevant background information, domain, and situational details",
  "instructions": "Step-by-step or detailed guidance on how to approach the task",
  "constraints": "Any limitations, requirements, or specific conditions to follow",
  "output_format": "Description of the desired response format and structure"
}

Ensure every field is thoughtfully populated with professional, precise language. Return ONLY the JSON object, with no additional text.`;

    // Build user message with raw idea and answers
    const answersText = Object.entries(answers)
      .map(([question, answer]) => `Q: ${question}\nA: ${answer}`)
      .join("\n\n");

    const userMessage = `Raw Idea: ${rawIdea}

Clarifying Answers:
${answersText}

Please create a refined ${mode === "natural" ? "natural language" : "structured JSON"} prompt based on this information.`;

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemMessage },
        { role: "user", content: userMessage },
      ],
      temperature: 0.7,
      max_tokens: 1500,
    });

    const refinedPrompt = completion.choices[0]?.message?.content || "";

    // For structured mode, validate JSON
    if (mode === "structured") {
      try {
        JSON.parse(refinedPrompt);
      } catch (error) {
        console.error("Invalid JSON generated:", error);
        return NextResponse.json(
          {
            error: "Failed to generate valid JSON. Please try again.",
            details: refinedPrompt,
          },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({
      success: true,
      refinedPrompt,
      mode,
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error("Error refining prompt:", error);
    return NextResponse.json(
      {
        error: "Failed to refine prompt",
        message: error?.message || "Unknown error occurred",
      },
      { status: 500 }
    );
  }
}
