import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

import { Input } from "../components/ui/input";

import { Button } from "../components/ui/button";

import { Label } from "../components/ui/label";

import { useAuth } from "../context/AuthContext";
import { CheckCircle, Loader2 } from "lucide-react";

export default function LoginPage() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [activeId, setActiveId] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    async function handleSubmit(
        e: FormEvent<HTMLFormElement>
    ) {
        e.preventDefault();

        setError("");

        if (!username || !password) {
            setError(
                "All fields are required"
            );

            return;
        }
        try {
            setLoading(true);
            const res = await fetch(
                "http://localhost:3000/login",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json",
                    },

                    body: JSON.stringify({
                        username,
                        password,
                    }),
                }
            );

            const data =
                await res.json();

            if (!res.ok) {
                setError(
                    data.message ||
                    "Login failed"
                );

                return;
            }

            login(data.token);

            navigate("/");
        } catch {
            setError(
                "Server connection failed"
            );
        } finally {
            setLoading(false);
        }
    }
    return (
        <div className="flex gap-2 justify-between overflow-hidden m-15 p-15">
            <div className="flex flex-col gap-2 items-center justify-end w-7/16 overflow-hidden m-10 p-10">
                <h1 className="font-bold text-6xl text-center w-full py-10">
                    Login
                </h1>
                <form
                    className="flex flex-col gap-8 w-full max-w-[500px]"
                    onSubmit={
                        handleSubmit
                    }
                >
                    <div className="flex flex-col gap-3">
                        <Label
                            htmlFor="username"
                            className={`text-lg transition-colors ${activeId === "username"
                                ? "text-blue-500"
                                : "text-gray-700 dark:text-gray-300"
                                }`}
                        >
                            Username
                        </Label>
                        <Input
                            type="text"
                            id="username"
                            value={username}
                            onFocus={() => setActiveId("username")}
                            onBlur={() => setActiveId("")}
                            onChange={(e) => setUsername(e.target.value)}
                            className="h-14 w-full border-gray-300 hover:border-blue-300 focus-visible:border-blue-300 focus-visible:ring-blue-300 rounded-full p-6"
                        />
                    </div>
                    <div className="flex flex-col gap-3">
                        <Label
                            htmlFor="password"
                            className={`text-lg transition-colors ${activeId === "password"
                                ? "text-blue-500"
                                : "text-gray-700 dark:text-gray-300"
                                }`}
                        >
                            Password
                        </Label>
                        <Input
                            type="password"
                            id="password"
                            value={password}
                            onFocus={() => setActiveId("password")}
                            onBlur={() => setActiveId("")}
                            onChange={(e) => setPassword(e.target.value)}
                            className="h-14 w-full border-gray-300 hover:border-blue-300 focus-visible:border-blue-300 focus-visible:ring-blue-300 rounded-full p-6"
                        />
                    </div>
                    <div className="flex flex-col items-center gap-4 pt-2">
                        {error && (
                            <p className="text-red-500">
                                {
                                    error
                                }
                            </p>
                        )}
                        <Button
                            type="submit"
                            disabled={
                                loading
                            }
                            className="w-96 h-14 m-1 text-lg rounded-full "
                        >
                            {loading ? (
                                <div className="flex items-center gap-2">
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Logging In...
                                </div>
                            ) : (
                                "Log In"
                            )}
                        </Button>
                    </div>
                </form>
                <Button
                    type="submit"
                    onClick={() =>
                        navigate(
                            "/signup"
                        )
                    }
                    className="bg-white text-underlined text-blue-400 hover:text-blue-700 px-2 py-2 m-1 rounded-lg transition h-[40px] w-[90px] cursor-pointer dark:bg-black"
                >
                    Don't Have an Account? Sign Up
                </Button>
            </div >
            <div className="items-center justify-center flex w-9/16">
                <CheckCircle className="text-gray-500 w-64 h-64" />
            </div>
        </div >
    );
}