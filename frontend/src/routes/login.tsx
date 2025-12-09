import { Component } from "solid-js";
import { useAuth } from "~/contexts/AuthContext";
import { Button } from "~/components/ui/button";
import PublicLayout from "~/layouts/PublicLayout";

const Login: Component = () => {
    const { login } = useAuth();

    return (
        <PublicLayout>
            <div class="container flex h-[calc(100vh-200px)] w-full flex-col items-center justify-center">
                <div class="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
                    <div class="flex flex-col space-y-2 text-center">
                        <h1 class="text-2xl font-semibold tracking-tight">
                            Welcome back
                        </h1>
                        <p class="text-sm text-muted-foreground">
                            Choose a demo account to sign in
                        </p>
                    </div>

                    <div class="grid gap-6">
                        <div class="grid gap-2">
                            <Button onClick={() => login("user@demo.test")}>
                                Login as Candidate (Demo)
                            </Button>
                            <Button variant="outline" onClick={() => login("admin@demo.test")}>
                                Login as Admin (Demo)
                            </Button>
                        </div>
                    </div>

                    <p class="px-8 text-center text-sm text-muted-foreground">
                        By clicking login, you agree to our Terms of Service.
                    </p>
                </div>
            </div>
        </PublicLayout>
    );
};

export default Login;
