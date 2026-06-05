import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

import { Input } from "../components/ui/input";

import { Button } from "../components/ui/button";

import { Label } from "../components/ui/label";

import { Loader2, UserPlus } from "lucide-react";

export default function SignUpPage() {
    const navigate = useNavigate();

    const [activeId, setActiveId] =
        useState("");

    const [username, setUsername] =
        useState("");

    const [password, setPassword] =
        useState("");

    const [
        confirmPassword,
        setConfirmPassword,
    ] = useState("");

    const [error, setError] =
        useState("");

    const [loading, setLoading] =
        useState(false);

    async function handleSubmit(
        e: FormEvent<HTMLFormElement>
    ) {
        e.preventDefault();

        setError("");

        if (
            !username ||
            !password ||
            !confirmPassword
        ) {
            setError(
                "All fields are required"
            );

            return;
        }

        if (
            password !==
            confirmPassword
        ) {
            setError(
                "Passwords do not match"
            );

            return;
        }

        try {
            setLoading(true);

            const res = await fetch(
                "http://localhost:3000/signup",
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
                    "Signup failed"
                );

                return;
            }

            console.log(data);

            navigate("/login");
        } catch {
            setError(
                "Server connection failed"
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="flex gap-2 justify-between overflow-hidden m-10 p-10">
            <div className="flex flex-col gap-2 items-center justify-center w-1/2 overflow-hidden m-10 p-10">
                <h1 className="font-bold text-6xl text-center w-full py-10">
                    Sign Up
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
                            className={`text-lg transition-colors ${activeId ===
                                "username"
                                ? "text-blue-500"
                                : "text-gray-700"
                                }`}
                        >
                            Username
                        </Label>

                        <Input
                            type="text"
                            id="username"
                            value={
                                username
                            }
                            onFocus={() =>
                                setActiveId(
                                    "username"
                                )
                            }
                            onBlur={() =>
                                setActiveId(
                                    ""
                                )
                            }
                            onChange={(e) =>
                                setUsername(
                                    e
                                        .target
                                        .value
                                )
                            }
                            className="h-14 w-full text-lg border-gray-300 hover:border-blue-300 focus-visible:border-blue-300 focus-visible:ring-blue-300 rounded-full p-6"
                        />
                    </div>

                    <div className="flex flex-col gap-3">
                        <Label
                            htmlFor="password"
                            className={`text-lg transition-colors ${activeId ===
                                "password"
                                ? "text-blue-500"
                                : "text-gray-700"
                                }`}
                        >
                            Password
                        </Label>

                        <Input
                            type="password"
                            id="password"
                            value={
                                password
                            }
                            onFocus={() =>
                                setActiveId(
                                    "password"
                                )
                            }
                            onBlur={() =>
                                setActiveId(
                                    ""
                                )
                            }
                            onChange={(e) =>
                                setPassword(
                                    e
                                        .target
                                        .value
                                )
                            }
                            className="h-14 w-full text-lg border-gray-300 hover:border-blue-300 focus-visible:border-blue-300 focus-visible:ring-blue-300 rounded-full p-6"
                        />
                    </div>

                    <div className="flex flex-col gap-3">
                        <Label
                            htmlFor="confirmPassword"
                            className={`text-lg transition-colors ${activeId ===
                                "confirmPassword"
                                ? "text-blue-500"
                                : "text-gray-700"
                                }`}
                        >
                            Confirm Password
                        </Label>
                        <Input
                            type="password"
                            id="confirmPassword"
                            value={
                                confirmPassword
                            }
                            onFocus={() =>
                                setActiveId(
                                    "confirmPassword"
                                )
                            }
                            onBlur={() =>
                                setActiveId(
                                    ""
                                )
                            }
                            onChange={(e) =>
                                setConfirmPassword(
                                    e
                                        .target
                                        .value
                                )
                            }
                            className="h-14 w-full text-lg border-gray-300 hover:border-blue-300 focus-visible:border-blue-300 focus-visible:ring-blue-300 rounded-full p-6"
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
                            className="w-96 h-14 m-1 text-lg rounded-full"
                        >
                            {loading ? (
                                <div className="flex items-center gap-2">
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Signing up...
                                </div>
                            ) : (
                                "Sign Up"
                            )}
                        </Button>
                    </div>
                </form>
                <Button
                    onClick={() =>
                        navigate(
                            "/login"
                        )
                    }
                    className="bg-white text-underlined text-blue-400 hover:text-blue-700 px-2 py-2 w-16 h-16 m-1 transition cursor-pointer dark:bg-black"
                >
                    Already Have an Account? Log In
                </Button>

            </div>

            <div className="items-center justify-center flex w-1/2">
                <UserPlus className="text-gray-500 w-64 h-64" />
            </div>
        </div>
    );
}