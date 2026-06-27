"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

export default function RegisterPage() {
    const router = useRouter();

    const [formData, setFormData] = useState({
        nombre: "",
        email: "",
        password: "",
        role: "CUSTOMER",
    });

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            setLoading(true);

            const res = await fetch(`${API_URL}/auth/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (!res.ok) {
                alert(data.message || "Error al registrar usuario");
                return;
            }

            alert("Usuario registrado correctamente");
            router.push("/login");
        } catch (error) {
            console.error("Error al registrar usuario:", error);
            alert("Error al registrar usuario");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-md mx-auto px-4 py-12">
            <div className="bg-white border border-gray-200 rounded-lg p-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-6">
                    Crear cuenta
                </h1>

                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Nombre
                        </label>

                        <input
                            type="text"
                            value={formData.nombre}
                            onChange={(e) =>
                                setFormData({ ...formData, nombre: e.target.value })
                            }
                            required
                            className="w-full p-2 border border-gray-300 rounded-md text-gray-900"
                            placeholder="Tu nombre"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Correo electrónico
                        </label>

                        <input
                            type="email"
                            value={formData.email}
                            onChange={(e) =>
                                setFormData({ ...formData, email: e.target.value })
                            }
                            required
                            className="w-full p-2 border border-gray-300 rounded-md text-gray-900"
                            placeholder="cliente@marketplace.com"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Contraseña
                        </label>

                        <input
                            type="password"
                            value={formData.password}
                            onChange={(e) =>
                                setFormData({ ...formData, password: e.target.value })
                            }
                            required
                            className="w-full p-2 border border-gray-300 rounded-md text-gray-900"
                            placeholder="Mínimo 6 caracteres"
                        />
                    </div>

                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Rol
                        </label>

                        <select
                            value={formData.role}
                            onChange={(e) =>
                                setFormData({ ...formData, role: e.target.value })
                            }
                            className="w-full p-2 border border-gray-300 rounded-md bg-white text-gray-900"
                        >
                            <option value="CUSTOMER">Cliente</option>
                            <option value="ADMIN">Administrador</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-gray-900 text-white py-2 rounded-md hover:bg-gray-800 disabled:opacity-50"
                    >
                        {loading ? "Registrando..." : "Registrarme"}
                    </button>
                </form>

                <p className="text-sm text-gray-600 mt-6 text-center">
                    ¿Ya tienes cuenta?{" "}
                    <Link href="/login" className="text-blue-600 hover:underline">
                        Inicia sesión
                    </Link>
                </p>
            </div>
        </div>
    );
}