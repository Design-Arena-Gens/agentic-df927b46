import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  buildBeatsPrompt,
  buildPublishingPrompt,
  buildRecommendationPrompt,
  buildStoryPrompt,
  buildVideoPrompt
} from "@/lib/prompts";
import { askModel } from "@/lib/ai";
import type { AgentResponse } from "@/lib/types";

const payloadSchema = z.object({
  sujet: z.string().min(3),
  ton: z.string().min(2),
  langue: z.string().default("fr"),
  dureeMinutes: z.number().min(1).max(60),
  focus: z.string().min(3)
});

const beatsSchema = z
  .array(
    z.object({
      titre: z.string(),
      resume: z.string(),
      momentDrole: z.string()
    })
  )
  .min(1);

const videoPlanSchema = z.object({
  promptVeo3: z.string(),
  narration: z.string(),
  listePlans: z.array(z.string()).min(1),
  conseilsProduction: z.array(z.string()).min(1)
});

const publishingSchema = z.object({
  titreVideo: z.string(),
  description: z.string(),
  tags: z.array(z.string()).min(1),
  meta: z.object({
    playlist: z.string(),
    miniature: z.string(),
    timingPublication: z.string(),
    appelsAction: z.array(z.string()).min(1)
  }),
  actions: z.array(z.string()).min(1)
});

const recommendationSchema = z.array(z.string()).min(1);

export async function POST(request: NextRequest) {
  let parsed;

  try {
    const body = await request.json();
    parsed = payloadSchema.parse(body);
  } catch (error) {
    return NextResponse.json(
      { error: "Payload invalide", details: error instanceof Error ? error.message : error },
      { status: 400 }
    );
  }

  try {
    const story = await askModel(
      buildStoryPrompt(parsed),
      "Tu écris toujours des histoires prêtes à être racontées sous forme de vlog."
    );

    const beatsRaw = await askModel(buildBeatsPrompt(parsed, story));
    const videoRaw = await askModel(buildVideoPrompt(parsed, story));
    const publishingRaw = await askModel(buildPublishingPrompt(parsed, story));
    const recommendationsRaw = await askModel(
      buildRecommendationPrompt(parsed, story),
      "Concis et pragmatique."
    );

    const beats = beatsSchema.parse(JSON.parse(beatsRaw));
    const video = videoPlanSchema.parse(JSON.parse(videoRaw));
    const publication = publishingSchema.parse(JSON.parse(publishingRaw));
    const recommandations = recommendationSchema.parse(
      recommendationsRaw
        .split("\n")
        .map((line) => line.replace(/^\d+\.\s*/, "").trim())
        .filter(Boolean)
    );

    const response: AgentResponse = {
      histoire: story,
      beats,
      video,
      publication,
      recommandations
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error(error);
    const message =
      error instanceof z.ZodError
        ? "Erreur lors de l'interprétation de la réponse du modèle."
        : error instanceof Error
        ? error.message
        : "Erreur inconnue";

    return NextResponse.json(
      {
        error: "Impossible de générer le plan complet.",
        details: message
      },
      { status: 500 }
    );
  }
}
