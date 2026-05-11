import type { TeamMember } from "@/features/team/types/team.types";

export const teamMembers: TeamMember[] = [
  {
    id: "tm-01",
    name: "Alex Morgan",
    role: "Creative director",
    bio: "Guides visual systems, typography, and storytelling for premium service brands.",
    specialties: ["Brand systems", "Art direction"],
  },
  {
    id: "tm-02",
    name: "Riley Chen",
    role: "Lead engineer",
    bio: "Architects Next.js foundations, performance budgets, and accessibility guardrails.",
  },
  {
    id: "tm-03",
    name: "Taylor Brooks",
    role: "Client success",
    bio: "Keeps scope crisp, timelines honest, and launches calm for busy owners.",
  },
];
