// Hardcoded mock data — no backend, no database, no real AI.
// This is what makes Vibenote a "fake" product the course can ship copy against.

export interface Meeting {
  id: string;
  title: string;
  date: string;
  duration: string;
  tag: string;
  preview: string;
  summary: string;
}

export const meetings: Meeting[] = [
  {
    id: "q2-launch-sync",
    title: "Q2 Launch Sync",
    date: "Apr 7, 2026",
    duration: "32 min",
    tag: "Product",
    preview:
      "Discussed the April 13 launch readiness, marketing site copy gaps, and the open question on the pricing page hero.",
    summary:
      "The team is on track for the April 13 launch. Three blockers remain: the pricing page hero copy is unresolved (Maya is owning), the demo video needs final review from Yuval, and the email confirmation flow needs one more round of QA. Next sync Wednesday.",
  },
  {
    id: "design-review-onboarding",
    title: "Design Review — Onboarding Flow v3",
    date: "Apr 6, 2026",
    duration: "47 min",
    tag: "Design",
    preview:
      "Walked through the v3 onboarding flow. Strong consensus on the new welcome screen, light pushback on the tooltip overload in step 4.",
    summary:
      "The new onboarding hits the right tone in the welcome screen. Step 4 was flagged as tooltip-heavy — the team agreed to cut two of the four tooltips and rely on the empty state copy to do the work instead. v4 ships to dev this Friday.",
  },
  {
    id: "customer-feedback-march",
    title: "Customer Feedback Roundup — March",
    date: "Apr 4, 2026",
    duration: "28 min",
    tag: "Research",
    preview:
      "Summary of 37 March interviews. Top theme: users want fewer notifications, not more features.",
    summary:
      "37 interviews, 1 dominant theme: users feel notification fatigue. Of the 37, 28 mentioned wanting more silence from the product, not more capability. The team agreed to delay the new alerts feature and ship the notification preferences UI in its place.",
  },
];
