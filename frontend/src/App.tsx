import {
    createBrowserRouter,
    RouterProvider,
    Outlet,
} from "react-router-dom";

import {
    useEffect,
    useState,
} from "react";

import SignUpPage from "./pages/SignUpPage";
import LoginPage from "./pages/LoginPage";
import ErrorPage from "./pages/ErrorPage";
import HomePage from "./pages/HomePage";

import Navbar from "./components/Navbar";

import {
    AuthProvider,
    useAuth,
} from "./context/AuthContext";

import ProtectedRoute from "./components/ProtectedRoute";

import "./App.css";

function Layout() {
    const { user } = useAuth();

    const [darkMode, setDarkMode] =
        useState(() =>
            window.matchMedia(
                "(prefers-color-scheme: dark)"
            ).matches
        );

    useEffect(() => {
        document.documentElement.classList.toggle(
            "dark",
            darkMode
        );
    }, [darkMode]);

    useEffect(() => {
        const mediaQuery =
            window.matchMedia(
                "(prefers-color-scheme: dark)"
            );

        const handleChange = (
            e: MediaQueryListEvent
        ) => {
            setDarkMode(e.matches);
        };

        mediaQuery.addEventListener(
            "change",
            handleChange
        );

        return () =>
            mediaQuery.removeEventListener(
                "change",
                handleChange
            );
    }, []);

    return (
        <div>
            {user && (
                <Navbar
                    darkMode={darkMode}
                    setDarkMode={
                        setDarkMode
                    }
                />
            )}

            <main>
                <Outlet />
            </main>
        </div>
    );
}

function App() {
    const router =
        createBrowserRouter([
            {
                path: "/",
                element: <Layout />,
                children: [
                    {
                        index: true,
                        element: (
                            <ProtectedRoute>
                                <HomePage />
                            </ProtectedRoute>
                        ),
                    },
                    {
                        path: "login",
                        element: <LoginPage />,
                    },
                    {
                        path: "signup",
                        element: <SignUpPage />,
                    },
                    {
                        path: "*",
                        element: <ErrorPage />,
                    },
                ],
            },
        ]);

    return (
        <AuthProvider>
            <RouterProvider
                router={router}
            />
        </AuthProvider>
    );
}

export default App;