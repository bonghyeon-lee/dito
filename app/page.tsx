"use client";

import Image from "next/image";
import { authClient } from "@/shared/lib/auth-client";

export default function Home() {
  const session = authClient.useSession();

  const handleSignIn = async () => {
    await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
    });
  };

  const handleSignOut = async () => {
    await authClient.signOut();
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-zinc-950">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-24 px-8 bg-white dark:bg-zinc-900 shadow-xl dark:shadow-none sm:rounded-2xl sm:min-h-[80vh] sm:my-8 transition-colors">
        <div className="flex flex-col items-center w-full gap-12">
          <Image
            className="dark:invert"
            src="/next.svg"
            alt="Next.js logo"
            width={120}
            height={24}
            priority
          />

          <div className="flex flex-col items-center gap-6 text-center">
            <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
              {session.data?.user ? `Welcome back, ${session.data.user.name}!` : "Dito (가제)"}
            </h1>
            <p className="max-w-md text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              {session.data?.user
                ? "Your personalized AI coaching is ready for you."
                : "나에게 최적화된 방법으로 목표를 달성하도록 돕는 AI 서비스"}
            </p>
          </div>

          <div className="flex flex-col items-center gap-4 w-full max-w-sm">
            {session.data?.user ? (
              <div className="flex flex-col items-center gap-6 w-full">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800 w-full border border-zinc-200 dark:border-zinc-700">
                  {session.data.user.image && (
                    <Image
                      src={session.data.user.image}
                      alt={session.data.user.name}
                      width={48}
                      height={48}
                      className="rounded-full shadow-sm"
                    />
                  )}
                  <div className="flex flex-col text-left">
                    <span className="font-semibold text-zinc-900 dark:text-zinc-100">{session.data.user.name}</span>
                    <span className="text-sm text-zinc-500 dark:text-zinc-400">{session.data.user.email}</span>
                  </div>
                </div>
                <div className="flex gap-4 w-full">
                  <button
                    onClick={() => window.location.href = "/home"}
                    className="flex-1 h-12 flex items-center justify-center rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-medium transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Go to Dashboard
                  </button>
                  <button
                    onClick={handleSignOut}
                    className="h-12 px-6 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 font-medium transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={handleSignIn}
                className="group flex h-14 w-full items-center justify-center gap-3 rounded-2xl bg-white dark:bg-zinc-100 px-6 text-zinc-900 font-semibold border border-zinc-200 dark:border-zinc-700 shadow-sm transition-all hover:shadow-md hover:bg-zinc-50 active:scale-[0.98]"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Continue with Google
              </button>
            )}
          </div>
        </div>

        <footer className="w-full flex justify-center gap-8 py-8 items-center border-t border-zinc-100 dark:border-zinc-800">
          <a
            className="text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
            href="/docs"
          >
            Documentation
          </a>
          <div className="w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          <a
            className="text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
            href="https://vercel.com/new"
            target="_blank"
            rel="noopener noreferrer"
          >
            Deploy Now
          </a>
        </footer>
      </main>
    </div>
  );
}
