import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In 🔐",
  description: "Sign in to JokeForge to save your favorite jokes.",
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}