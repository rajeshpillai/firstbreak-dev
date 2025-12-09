import { Component } from "solid-js";
import { useAuth } from "~/contexts/AuthContext";
import { Button } from "~/components/ui/button";
import PublicLayout from "~/layouts/PublicLayout";

const Dashboard: Component = () => {
    const { auth, logout } = useAuth();

    return (
        <PublicLayout>
            <div class="container py-8">
                <div class="flex items-center justify-between">
                    <h1 class="text-3xl font-bold">Candidate Dashboard</h1>
                    <div class="flex items-center gap-4">
                        <span>Welcome, {auth.user?.name}</span>
                        <Button variant="outline" onClick={logout}>Logout</Button>
                    </div>
                </div>

                <div class="mt-8 grid gap-4">
                    <div class="rounded-lg border p-6">
                        <h2 class="text-xl font-bold">Your Applications</h2>
                        <p class="text-muted-foreground">No applications yet.</p>
                    </div>
                    <div class="rounded-lg border p-6">
                        <h2 class="text-xl font-bold">Recommended Jobs</h2>
                        <p class="text-muted-foreground">Coming soon...</p>
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
};

export default Dashboard;
