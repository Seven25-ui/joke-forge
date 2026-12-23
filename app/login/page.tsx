"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase-browser";
import { toast } from "sonner";
import { motion } from "framer-motion";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"login" | "signup">("login");
  const router = useRouter();
  const supabase = createClient();

  async function submit() {
    if (!email || !password) {
      toast.error("Fill in email and password");
      return;
    }
    setLoading(true);
    try {
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        toast.success("Welcome back! 🎭");
        router.push("/");
        router.refresh();
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
        });
        if (error) throw error;

        if (data.session) {
          toast.success("Account created & signed in! 🎭");
          router.push("/");
          router.refresh();
        } else {
          toast.success("Account created! Check your email to confirm 📧", {
            duration: 6000,
          });
          setMode("login");
        }
      }
    } catch (err: any) {
      toast.error(err.message ?? "Auth failed 😢");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-zinc-950 p-6 text-zinc-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-600/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-fuchsia-600/10 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="relative w-full max-w-sm space-y-6 rounded-3xl border border-zinc-800/80 bg-zinc-900/60 p-8 shadow-xl backdrop-blur"
      >
        <div className="text-center">
          <Link href="/" className="font-bold text-violet-400">
            JokeForge 🎭
          </Link>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight">
            {mode === "login" ? "Welcome back" : "Create account"}
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            {mode === "login"
              ? "Sign in to continue"
              : "Sign up to save your jokes"}
          </p>
        </div>

        <div className="space-y-3">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100 focus:border-violet-500 focus:outline-none"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-zinc-100 focus:border-violet-500 focus:outline-none"
          />
        </div>

        <motion.button
          type="button"
          onClick={submit}
          disabled={loading}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-violet-600 py-3 font-semibold text-white shadow-lg shadow-violet-600/30 disabled:opacity-50"
        >
          {loading
            ? "Loading... ✨"
            : mode === "login"
            ? "Sign In 🔐"
            : "Sign Up 🎭"}
        </motion.button>

        <div className="text-center text-xs text-zinc-400">
          {mode === "login" ? (
            <>
              Wala pa ka account?{" "}
              <button
                type="button"
                onClick={() => setMode("signup")}
                className="font-medium text-violet-400 hover:text-violet-300"
              >
                Sign up
              </button>
            </>
          ) : (
            <>
              Naa na ka account?{" "}
              <button
                type="button"
                onClick={() => setMode("login")}
                className="font-medium text-violet-400 hover:text-violet-300"
              >
                Sign in
              </button>
            </>
          )}
        </div>
      </motion.div>
    </main>
  );
}