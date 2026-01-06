"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useUserStore } from "@/entities/user";

export function OnboardingGuard({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const { isAuthenticated, lastOnboardedAt } = useUserStore();

    useEffect(() => {
        // If authenticated but hasn't completed onboarding, and not already in onboarding pages
        if (isAuthenticated && !lastOnboardedAt && !pathname?.startsWith("/onboarding")) {
            router.push("/onboarding");
        }
    }, [isAuthenticated, lastOnboardedAt, pathname, router]);

    return <>{children}</>;
}
