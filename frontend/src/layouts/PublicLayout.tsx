import { Component } from "solid-js";
import { A } from "@solidjs/router";
import { useAuth } from "~/contexts/AuthContext";
import { Button } from "~/components/ui/button";

const PublicLayout: Component<{ children: any }> = (props) => {
    const { auth, logout } = useAuth();

    return (
        <div class="min-h-screen flex flex-col">
            <nav class="border-b">
                <div class="container mx-auto px-4 py-4 flex items-center justify-between">
                    <A href="/" class="text-2xl font-bold text-primary">
                        Firstbreak.dev
                    </A>
                    <div class="flex items-center gap-4">
                        {auth.isAuthenticated ? (
                            <>
                                <span class="text-sm text-muted-foreground">
                                    {auth.user?.name}
                                </span>
                                <Button variant="outline" onClick={logout}>
                                    Logout
                                </Button>
                            </>
                        ) : (
                            <A href="/login">
                                <Button>Get Started</Button>
                            </A>
                        )}
                    </div>
                </div>
            </nav>

            <main class="flex-1">
                {props.children}
            </main>

            <footer class="border-t py-6">
                <div class="container text-center text-sm text-muted-foreground">
                    © 2025 Firstbreak.dev. All rights reserved.
                </div>
            </footer>
        </div>
    );
};

export default PublicLayout;
