import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * API endpoint to generate clarifying questions based on user's initial idea
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { rawIdea } = body;

    // Validate inputs
    if (!rawIdea) {
      return NextResponse.json(
        { error: "Missing required field: rawIdea" },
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

    // System message for generating clarifying questions
    const systemMessage = `You are an expert AI prompt engineer. Your task is to analyze a user's initial prompt idea and generate exactly 5 intelligent, targeted clarifying questions that will help refine their prompt.

The questions should:
- Be specific to their idea and use case
- Cover different aspects: goals, audience, context, constraints, and desired output
- Be open-ended to gather detailed information
- Help transform a vague idea into a precise, actionable prompt
- Be professional yet conversational

Return ONLY a JSON array of exactly 5 questions, nothing else. Format:
["Question 1?", "Question 2?", "Question 3?", "Question 4?", "Question 5?"]`;

    const userMessage = `Initial Idea: ${rawIdea}

Generate 5 clarifying questions to help refine this into a world-class AI prompt.`;

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemMessage },
        { role: "user", content: userMessage },
      ],
      temperature: 0.8,
      max_tokens: 500,
    });

    const questionsText = completion.choices[0]?.message?.content || "";

    // Parse and validate JSON
    let questions: string[];
    try {
      questions = JSON.parse(questionsText);
      
      if (!Array.isArray(questions) || questions.length !== 5) {
        throw new Error("Invalid questions format");
      }
    } catch (error) {
      console.error("Failed to parse questions:", error);
      return NextResponse.json(
        {
          error: "Failed to generate valid questions. Please try again.",
          details: questionsText,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      questions,
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error("Error generating questions:", error);
    return NextResponse.json(
      {
        error: "Failed to generate clarifying questions",
        message: error?.message || "Unknown error occurred",
      },
      { status: 500 }
    );
  }
}
