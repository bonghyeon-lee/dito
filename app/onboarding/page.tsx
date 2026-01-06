export default function OnboardingPage() {
    return (
        <main className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center p-6">
            <div className="text-center space-y-4">
                <h1 className="text-4xl font-bold tracking-tight">Welcome to Dito</h1>
                <p className="text-zinc-400 max-w-md mx-auto">
                    We need to learn a bit more about you to provide the best coaching experience.
                    Starting your persona analysis interview...
                </p>
                <div className="pt-8">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-violet-500 mx-auto"></div>
                </div>
            </div>
        </main>
    );
}
