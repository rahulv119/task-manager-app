import {
    createContext,
    useContext,
    useState,
    useEffect,
} from "react";

type User = {
    token: string | null;
};

type AuthContextType = {
    user: User | null;
    loading: boolean;
    login: (token: string) => void;
    logout: () => void;
};

const AuthContext =
    createContext<AuthContextType | null>(
        null
    );

export function AuthProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            setUser({token});
        }
        setLoading(false);
    }, []);
    function login(token: string) {
        localStorage.setItem("token",token);
        setUser({ token });
    }

    function logout() {
        localStorage.removeItem(
            "token"
        );

        setUser(null);
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context =
        useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used inside AuthProvider"
        );
    }

    return context;
}