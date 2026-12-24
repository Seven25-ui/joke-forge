import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Leaderboard 🏆",
  description: "Top-ranked Pinoy jokes by Elo — filter by language and mood.",
};

export default function LeaderboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}