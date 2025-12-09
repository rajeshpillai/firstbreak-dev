import { createContext, ParentComponent, useContext, createSignal, onMount } from "solid-js";
import { useNavigate } from "@solidjs/router";
import { createStore } from "solid-js/store";

interface User {
    id: number;
    email: string;
    role: string;
    name: string;
}

interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
}

interface AuthContextValue {
    auth: AuthState;
    login: (email: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextValue>();

export const AuthProvider: ParentComponent = (props) => {
    const [auth, setAuth] = createStore<AuthState>({
        user: null,
        token: null,
        isAuthenticated: false,
    });

    const navigate = useNavigate();

    onMount(() => {
        const token = localStorage.getItem("token");
        const user = localStorage.getItem("user");
        if (token && user) {
            setAuth({
                token,
                user: JSON.parse(user),
                isAuthenticated: true,
            });
        }
    });

    const login = async (email: string) => {
        try {
            const response = await fetch("http://localhost:3001/api/v1/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password: "demo" }),
            });

            if (!response.ok) throw new Error("Login failed");

            const data = await response.json();

            setAuth({
                token: data.token,
                user: data.user,
                isAuthenticated: true,
            });

            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));

            if (data.user.role === "company_admin") {
                navigate("/admin");
            } else {
                navigate("/dashboard");
            }
        } catch (error) {
            console.error("Login error:", error);
            alert("Login failed. Is the backend running?");
        }
    };

    const logout = () => {
        setAuth({ user: null, token: null, isAuthenticated: false });
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    return (
        <AuthContext.Provider value={{ auth, login, logout }}>
            {props.children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
