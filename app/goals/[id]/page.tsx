import { getSession } from "@/features/auth/api/getSession";
import { getGoalDetails } from "@/features/goals/api/getGoalDetails";
import { GoalDetailView } from "@/features/goals/ui/GoalDetailView";
import { redirect } from "next/navigation";

export default async function GoalDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const session = await getSession();
    if (!session?.user?.id) {
        redirect("/login");
    }

    const { id } = await params;
    const goalId = parseInt(id);
    if (isNaN(goalId)) {
        redirect("/");
    }

    const data = await getGoalDetails(goalId, session.user.id);

    if (!data) {
        return (
            <main className="min-h-screen bg-zinc-950 text-white flex items-center justify-center">
                <p className="text-zinc-500">Goal not found.</p>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-zinc-950 text-white p-6 md:p-12 lg:p-24 pb-32">
            <GoalDetailView
                goal={data.goal}
                milestones={data.milestones}
                routines={data.routines}
                userId={session.user.id}
            />
        </main>
    );
}
