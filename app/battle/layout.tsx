import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Joke Battle ⚔️",
  description:
    "Vote on the funniest Pinoy jokes — live Elo ranking. Battle mode for the best AI-generated jokes.",
};

export default function BattleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}