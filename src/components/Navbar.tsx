"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type User = {
    id: number;
    nombre: string;
    email: string;
    role: "ADMIN" | "CUSTOMER";
};

export default function Navbar() {
    const router = useRouter();
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const loadUser = () => {
            const storedUser = localStorage.getItem("user");

            if (storedUser) {
                setUser(JSON.parse(storedUser));
            } else {
                setUser(null);
            }
        };

        loadUser();

        window.addEventListener("auth-change", loadUser);

        return () => {
            window.removeEventListener("auth-change", loadUser);
        };
    }, []);
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        document.cookie = "token=; path=/; max-age=0";
        document.cookie = "role=; path=/; max-age=0";

        window.dispatchEvent(new Event("auth-change"));

        setUser(null);
        router.push("/login");
    };

    return (
        <nav className="bg-white border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                <Link href="/" className="text-xl font-bold text-gray-900">
                    ProductStore
                </Link>

                <div className="flex gap-6 items-center">
                    <Link
                        href="/"
                        className="text-gray-600 hover:text-gray-900 transition-colors"
                    >
                        Productos
                    </Link>

                    {user?.role === "ADMIN" && (
                        <Link
                            href="/admin"
                            className="text-gray-600 hover:text-gray-900 transition-colors"
                        >
                            Admin
                        </Link>
                    )}

                    {!user ? (
                        <>
                            <Link
                                href="/login"
                                className="text-gray-600 hover:text-gray-900 transition-colors"
                            >
                                Login
                            </Link>

                            <Link
                                href="/register"
                                className="text-gray-600 hover:text-gray-900 transition-colors"
                            >
                                Registro
                            </Link>
                        </>
                    ) : (
                        <>
                            <span className="text-sm text-gray-500">
                                {user.nombre} ({user.role})
                            </span>

                            <button
                                onClick={handleLogout}
                                className="text-red-600 hover:text-red-800"
                            >
                                Cerrar sesión
                            </button>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}