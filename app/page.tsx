"use client";

import { motion, Variants } from "framer-motion";
import { authClient } from "@/shared/lib/auth-client";
import {
  BarChart3,
  CheckCircle2,
  MessageSquare,
  Zap,
  Trophy,
  ArrowRight,
  LogOut,
  LayoutDashboard
} from "lucide-react";
import Image from "next/image";

export default function Home() {
  const session = authClient.useSession();
  const user = session.data?.user;

  const handleSignIn = async () => {
    await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
    });
  };

  const handleSignOut = async () => {
    await authClient.signOut();
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-50 selection:bg-violet-500/30 font-sans">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-violet-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px]" />
      </div>

      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-32">
        {/* Hero Section */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="flex flex-col items-center text-center gap-8 mb-32"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900/50 border border-zinc-800 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-medium text-emerald-400 uppercase tracking-wider">Now in Beta</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold tracking-tight bg-gradient-to-b from-zinc-50 to-zinc-400 bg-clip-text text-transparent"
          >
            Your Vibe,<br />Your Goal
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="max-w-2xl text-lg md:text-xl text-zinc-400 leading-relaxed"
          >
            나에게 최적화된 방법으로 목표를 달성하도록 돕는 AI 서비스.
            <br className="hidden md:block" />
            페르소나 분석을 통해 당신에게 딱 맞는 코칭 경험을 제공합니다.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 mt-4 w-full sm:w-auto">
            {user ? (
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-900/50 border border-zinc-800 backdrop-blur-md">
                  {user.image && (
                    <Image
                      src={user.image}
                      alt={user.name}
                      width={48}
                      height={48}
                      className="rounded-full border-2 border-zinc-800"
                    />
                  )}
                  <div className="text-left">
                    <p className="font-semibold text-zinc-100">{user.name}</p>
                    <p className="text-xs text-zinc-500">{user.email}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <button
                    onClick={() => window.location.href = "/home"}
                    className="flex-1 h-14 px-8 inline-flex items-center justify-center gap-2 rounded-2xl bg-zinc-50 text-zinc-950 font-semibold transition-all hover:scale-[1.02] active:scale-95 group"
                  >
                    <LayoutDashboard className="w-5 h-5" />
                    대시보드로 이동
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                  <button
                    onClick={handleSignOut}
                    className="h-14 px-6 inline-flex items-center justify-center rounded-2xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-50 transition-colors active:scale-95"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={handleSignIn}
                className="group h-14 px-8 inline-flex items-center justify-center gap-3 rounded-2xl bg-white text-zinc-950 font-bold shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all hover:scale-[1.02] active:scale-95"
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
                Google로 시작하기
              </button>
            )}
          </motion.div>
        </motion.div>

        {/* Bento Grid Features */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <BentoItem
            title="Persona Analysis"
            description="인공지능이 당신의 성향을 분석하여 최적화된 코칭 스타일을 설정합니다."
            icon={<Zap className="w-6 h-6 text-amber-400" />}
            className="md:col-span-2"
          />
          <BentoItem
            title="Roadmap"
            description="목표 달성을 위한 단계별 로드맵을 시각화하여 보여줍니다."
            icon={<BarChart3 className="w-6 h-6 text-violet-400" />}
          />
          <BentoItem
            title="Interactive Chat"
            description="스파르타부터 다정함까지, 선택한 코치와 실시간으로 소통하세요."
            icon={<MessageSquare className="w-6 h-6 text-blue-400" />}
          />
          <BentoItem
            title="Visual Growth"
            description="성장하는 과정을 한눈에 확인하고 보상을 획득하세요."
            icon={<Trophy className="w-6 h-6 text-emerald-400" />}
            className="md:col-span-2"
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-900 bg-zinc-950/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tighter">Dito.</span>
            <span className="text-xs text-zinc-500 font-medium">© 2026 Dito Team.</span>
          </div>
          <div className="flex gap-8">
            <FooterLink href="/docs">Docs</FooterLink>
            <FooterLink href="#">Privacy</FooterLink>
            <FooterLink href="#">Terms</FooterLink>
            <FooterLink href="#">Contact</FooterLink>
          </div>
        </div>
      </footer>
    </div>
  );
}

function BentoItem({ title, description, icon, className = "" }: { title: string, description: string, icon: React.ReactNode, className?: string }) {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.01 }}
      className={`group relative overflow-hidden p-8 rounded-[2rem] bg-zinc-900/40 border border-zinc-800/50 backdrop-blur-sm transition-all hover:bg-zinc-900/60 hover:border-zinc-700/50 ${className}`}
    >
      <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
        {icon}
      </div>
      <div className="flex flex-col gap-4 h-full">
        <div className="w-12 h-12 rounded-2xl bg-zinc-950 flex items-center justify-center border border-zinc-800">
          {icon}
        </div>
        <div>
          <h3 className="text-xl font-bold mb-2 text-zinc-100">{title}</h3>
          <p className="text-zinc-500 leading-relaxed group-hover:text-zinc-400 transition-colors">
            {description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

function FooterLink({ href, children }: { href: string, children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="text-sm font-medium text-zinc-500 hover:text-zinc-100 transition-colors"
    >
      {children}
    </a>
  );
}
