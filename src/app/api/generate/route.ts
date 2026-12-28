import { NextResponse } from "next/server";
import { buildDemoConcepts } from "@/lib/logo-generator";
import { GenerationRequest } from "@/types/logo";

/**
 * POST /api/generate
 *
 * Modular AI Logo Concept Endpoint.
 *
 * To connect an external AI provider (e.g., Gemini API, OpenAI, or a custom vector model):
 * 1. Add `LOGO_AI_API_KEY` to `.env.local`.
 * 2. Check `process.env.LOGO_AI_API_KEY` below and send the structured brand brief
 *    to your model to return SVG element JSON or vector artwork.
 * 3. When no key is present, this route honestly executes in Demo Mode and returns
 *    tailored vector concepts via `buildDemoConcepts()`.
 */
export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<GenerationRequest>;
    if (!body.brandName || !body.brandName.trim()) {
      return NextResponse.json(
        { error: "Brand name is required to generate logo concepts." },
        { status: 400 }
      );
    }

    const request: GenerationRequest = {
      brandName: body.brandName.trim(),
      industry: body.industry || "Technology",
      description: body.description || "",
      preferredColors: Array.isArray(body.preferredColors) ? body.preferredColors : ["#4F46E5"],
      style: body.style || "Modern",
      targetAudience: body.targetAudience || "",
      tagline: body.tagline || "",
    };

    // Integration hook for live AI generation:
    // if (process.env.LOGO_AI_API_KEY) { ... }

    const result = buildDemoConcepts(request);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
