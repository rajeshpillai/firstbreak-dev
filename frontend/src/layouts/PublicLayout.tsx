import { Component, JSX } from "solid-js";
import { A } from "@solidjs/router";
import { Button } from "~/components/ui/button";

const PublicLayout: Component<{ children: JSX.Element }> = (props) => {
    return (
        <div class="flex min-h-screen flex-col">
            {/* Navbar */}
            <header class="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div class="container flex h-16 items-center justify-between">
                    <div class="flex items-center gap-2 font-bold text-xl text-primary">
                        {/* Logo Icon could go here */}
                        Firstbreak
                    </div>
                    <nav class="flex items-center gap-4">
                        <A href="/login">
                            <Button variant="ghost">Login</Button>
                        </A>
                        <A href="/login">
                            <Button>Get Started</Button>
                        </A>
                    </nav>
                </div>
            </header>

            {/* Main Content */}
            <main class="flex-1">
                {props.children}
            </main>

            {/* Footer */}
            <footer class="border-t py-6 md:py-0">
                <div class="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
                    <p class="text-center text-sm leading-loose text-muted-foreground md:text-left">
                        Built for early-career developers.
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default PublicLayout;
