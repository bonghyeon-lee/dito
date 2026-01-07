import { EditProfileForm } from "@/features/profile";
import { PersonaList } from "@/features/profile/ui/PersonaList";
import { Button } from "@/shared/ui";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function ProfileSettingsPage() {
    return (
        <main className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col items-center p-6 md:p-24">
            <div className="max-w-md w-full mb-8">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors group"
                >
                    <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                    Back to Home
                </Link>
            </div>

            <div className="w-full flex flex-col items-center">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Profile Settings</h1>
                    <p className="text-zinc-500">Manage your identity across the Dito platform.</p>
                </div>

                <EditProfileForm />

                <div className="w-full max-w-4xl mt-16 pt-16 border-t border-white/5">
                    <PersonaList />
                </div>
            </div>
        </main>
    );
}
