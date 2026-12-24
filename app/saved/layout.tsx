import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Saved Jokes 💾",
  description: "Your bookmarked Pinoy jokes — synced to your account.",
};

export default function SavedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}