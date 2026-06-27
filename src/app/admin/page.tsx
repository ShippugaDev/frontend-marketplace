"use client";

import { useEffect, useState } from "react";
import { Product, Category, ApiResponse } from "@/types/product";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

export default function AdminPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState<number | null>(null);

    const [formData, setFormData] = useState({
        nombre: "",
        precio: "",
        descripcion: "",
        imageUrl: "",
        CategoryId: "",
    });

    const getToken = () => {
        if (typeof window === "undefined") return "";
        return localStorage.getItem("token") || "";
    };

    const fetchProducts = async () => {
        try {
            const res = await fetch(`${API_URL}/products`);
            const data: ApiResponse<Product[]> = await res.json();

            if (data.success) {
                setProducts(data.data);
            }
        } catch (error) {
            console.error("Error al obtener productos:", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchCategories = async () => {
        try {
            const res = await fetch(`${API_URL}/categories`);
            const data: ApiResponse<Category[]> = await res.json();

            if (data.success) {
                setCategories(data.data);
            }
        } catch (error) {
            console.error("Error al obtener categorías:", error);
        }
    };

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        const token = localStorage.getItem("token");

        if (!storedUser || !token) {
            alert("Debes iniciar sesión como ADMIN.");
            window.location.href = "/login";
            return;
        }

        const user = JSON.parse(storedUser);

        if (user.role !== "ADMIN") {
            alert("No tienes permisos para acceder al panel de administración.");
            window.location.href = "/";
            return;
        }

        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchProducts();

        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchCategories();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const token = getToken();

        if (!token) {
            alert("Debes iniciar sesión como ADMIN para guardar productos.");
            return;
        }

        const url = editingId
            ? `${API_URL}/products/${editingId}`
            : `${API_URL}/products`;

        const method = editingId ? "PUT" : "POST";

        try {
            const res = await fetch(url, {
                method,
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    nombre: formData.nombre,
                    precio: parseFloat(formData.precio),
                    descripcion: formData.descripcion,
                    imageUrl: formData.imageUrl,
                    CategoryId: formData.CategoryId ? Number(formData.CategoryId) : null,
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                alert(data.message || "No se pudo guardar el producto");
                return;
            }

            setFormData({
                nombre: "",
                precio: "",
                descripcion: "",
                imageUrl: "",
                CategoryId: "",
            });

            setEditingId(null);
            fetchProducts();
        } catch (error) {
            console.error("Error al guardar producto:", error);
        }
    };

    const handleEdit = (product: Product) => {
        setEditingId(product.id);

        setFormData({
            nombre: product.nombre,
            precio: String(product.precio),
            descripcion: product.descripcion || "",
            imageUrl: product.imageUrl || "",
            CategoryId: product.CategoryId ? String(product.CategoryId) : "",
        });
    };

    const handleCancel = () => {
        setEditingId(null);

        setFormData({
            nombre: "",
            precio: "",
            descripcion: "",
            imageUrl: "",
            CategoryId: "",
        });
    };

    const handleDelete = async (id: number) => {
        const token = getToken();

        if (!token) {
            alert("Debes iniciar sesión como ADMIN para eliminar productos.");
            return;
        }

        const confirmDelete = confirm("¿Seguro que deseas eliminar este producto?");

        if (!confirmDelete) return;

        try {
            const res = await fetch(`${API_URL}/products/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const data = await res.json();

            if (!res.ok) {
                alert(data.message || "No se pudo eliminar el producto");
                return;
            }

            fetchProducts();
        } catch (error) {
            console.error("Error al eliminar producto:", error);
        }
    };

    if (loading) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-12">
                <p className="text-center text-gray-500">Cargando productos...</p>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">
                Administración de Productos
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <form
                    onSubmit={handleSubmit}
                    className="bg-white border border-gray-200 rounded-lg p-6 h-fit"
                >
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">
                        {editingId ? "Editar producto" : "Crear producto"}
                    </h2>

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
                            placeholder="Nombre del producto"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Precio
                        </label>
                        <input
                            type="number"
                            step="0.01"
                            value={formData.precio}
                            onChange={(e) =>
                                setFormData({ ...formData, precio: e.target.value })
                            }
                            required
                            className="w-full p-2 border border-gray-300 rounded-md text-gray-900"
                            placeholder="Precio"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Categoría
                        </label>
                        <select
                            value={formData.CategoryId}
                            onChange={(e) =>
                                setFormData({ ...formData, CategoryId: e.target.value })
                            }
                            className="w-full p-2 border border-gray-300 rounded-md bg-white text-gray-900"
                        >
                            <option value="">Seleccionar categoría</option>

                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.nombre}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            URL de imagen
                        </label>
                        <input
                            type="text"
                            value={formData.imageUrl}
                            onChange={(e) =>
                                setFormData({ ...formData, imageUrl: e.target.value })
                            }
                            className="w-full p-2 border border-gray-300 rounded-md text-gray-900"
                            placeholder="https://..."
                        />
                    </div>

                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Descripción
                        </label>
                        <textarea
                            value={formData.descripcion}
                            onChange={(e) =>
                                setFormData({ ...formData, descripcion: e.target.value })
                            }
                            className="w-full p-2 border border-gray-300 rounded-md text-gray-900"
                            placeholder="Descripción del producto"
                            rows={4}
                        />
                    </div>

                    <div className="flex gap-2">
                        <button
                            type="submit"
                            className="flex-1 bg-gray-900 text-white py-2 rounded-md hover:bg-gray-800"
                        >
                            {editingId ? "Actualizar" : "Crear"}
                        </button>

                        {editingId && (
                            <button
                                type="button"
                                onClick={handleCancel}
                                className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-md hover:bg-gray-100"
                            >
                                Cancelar
                            </button>
                        )}
                    </div>
                </form>

                <div className="lg:col-span-2 bg-white border border-gray-200 rounded-lg p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">
                        Lista de productos
                    </h2>

                    {products.length === 0 ? (
                        <p className="text-gray-500">No hay productos registrados.</p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full border-collapse">
                                <thead>
                                    <tr className="border-b border-gray-200 text-left">
                                        <th className="py-3 px-2 text-sm font-semibold text-gray-700">
                                            Producto
                                        </th>
                                        <th className="py-3 px-2 text-sm font-semibold text-gray-700">
                                            Categoría
                                        </th>
                                        <th className="py-3 px-2 text-sm font-semibold text-gray-700">
                                            Precio
                                        </th>
                                        <th className="py-3 px-2 text-sm font-semibold text-gray-700">
                                            Acciones
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {products.map((product) => (
                                        <tr key={product.id} className="border-b border-gray-100">
                                            <td className="py-3 px-2 text-gray-900">
                                                <div className="flex items-center gap-3">
                                                    {product.imageUrl ? (
                                                        <img
                                                            src={product.imageUrl}
                                                            alt={product.nombre}
                                                            className="w-12 h-12 object-cover rounded-md"
                                                        />
                                                    ) : (
                                                        <div className="w-12 h-12 bg-gray-200 rounded-md" />
                                                    )}

                                                    <span>{product.nombre}</span>
                                                </div>
                                            </td>

                                            <td className="py-3 px-2 text-gray-700">
                                                {product.Category?.nombre || "Sin categoría"}
                                            </td>

                                            <td className="py-3 px-2 text-gray-700">
                                                S/ {Number(product.precio).toFixed(2)}
                                            </td>

                                            <td className="py-3 px-2">
                                                <div className="flex gap-3">
                                                    <button
                                                        onClick={() => handleEdit(product)}
                                                        className="text-blue-600 hover:text-blue-800"
                                                    >
                                                        Editar
                                                    </button>

                                                    <button
                                                        onClick={() => handleDelete(product.id)}
                                                        className="text-red-600 hover:text-red-800"
                                                    >
                                                        Eliminar
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}