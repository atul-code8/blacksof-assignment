import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const defaultCards = [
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

export async function POST() {
  try {
    console.log("Resetting cards to default seed data...");
    
    // Clear existing cards
    await prisma.card.deleteMany();
    
    // Insert original cards
    for (const card of defaultCards) {
      await prisma.card.create({
        data: card,
      });
    }
    
    console.log("Database cards reset successfully!");
    return NextResponse.json({ message: "Cards reset to defaults successfully!" }, { status: 200 });
  } catch (error) {
    console.error("Error during cards reset:", error);
    return NextResponse.json(
      { error: "Failed to reset cards to seed data." },
      { status: 500 }
    );
  }
}
