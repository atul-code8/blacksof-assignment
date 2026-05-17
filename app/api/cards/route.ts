import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const cardSchema = z.object({
  id: z.number().int(),
  label: z.string().min(1, "Label is required"),
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  image: z.string().min(1, "Image path is required"),
  color: z.string().regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, "Color must be a valid hex color"),
  details: z.array(z.string()).default([]),
});

const fallbackCards = [
  {
    id: 1,
    label: "Smart Analytics & Reporting",
    title: "Data-driven decisions made easy.",
    description:
      "Get deep insights into your building operations with automated reports and real-time dashboards.",
    image: "/images/image 93.png",
    color: "#F8FAFC",
    details: [],
  },
  {
    id: 2,
    label: "Smart Alerts",
    title: "Never miss what matters.",
    description:
      "Customizable alerts that ensure you are always aware of critical events and anomalies.",
    image: "/images/image 92.png",
    color: "#F1F5F9",
    details: [],
  },
  {
    id: 3,
    label: "Facility-Wide Monitoring & Control",
    title: "One platform. Total control.",
    description:
      "Monitor all your equipment across different locations from a single, unified interface.",
    image: "/images/image 91.png",
    color: "#E2E8F0",
    details: [],
  },
  {
    id: 4,
    label: "Intelligent Automation",
    title:
      "Your building's intelligence engine. Learning, adapting, and acting in real time.",
    description:
      "Let's bring your systems to life with automation that evolves by the minute, making data-driven decisions to optimize performance without compromises.",
    image: "/images/image 90.png",
    color: "#F8FAFC",
    details: [
      "Joule Recipes for routine actions",
      "Dynamic equipment orchestration",
      "Balanced equipment utilization",
    ],
  },
];

export async function GET() {
  try {
    const cards = await prisma.card.findMany({
      orderBy: { id: "asc" },
    });
    
    // If no cards found, use fallbackCards
    if (cards.length === 0) {
      return NextResponse.json(fallbackCards);
    }
    
    return NextResponse.json(cards);
  } catch (error) {
    console.warn("Failed to fetch cards from database, using fallback data:", error);
    return NextResponse.json(fallbackCards);
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    
    // Validate request body
    const result = cardSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: "Validation failed", details: result.error.issues },
        { status: 400 }
      );
    }

    const { id, label, title, description, image, color, details } = result.data;

    // Update in database using upsert in case card wasn't fully seeded yet
    const updatedCard = await prisma.card.upsert({
      where: { id },
      update: {
        label,
        title,
        description,
        image,
        color,
        details,
      },
      create: {
        id,
        label,
        title,
        description,
        image,
        color,
        details,
      },
    });

    return NextResponse.json(updatedCard);
  } catch (error) {
    console.error("Error updating card:", error);
    return NextResponse.json(
      { error: "Failed to update card information." },
      { status: 500 }
    );
  }
}

