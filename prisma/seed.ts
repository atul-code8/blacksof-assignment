import { prisma } from "../lib/prisma";

const cards = [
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

async function main() {
  console.log("Seeding database...");
  
  // Clear existing cards
  await prisma.card.deleteMany();
  
  // Insert new cards
  for (const card of cards) {
    await prisma.card.create({
      data: card,
    });
  }
  
  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error("Error during seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
