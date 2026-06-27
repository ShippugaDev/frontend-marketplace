import Link from "next/link";
import { notFound } from "next/navigation";
import { Product, ApiResponse } from "@/types/product";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

async function getProduct(id: string): Promise<Product | null> {
    try {
        const res = await fetch(`${API_URL}/products/${id}`, {
            cache: "no-store",
        });

        if (!res.ok) return null;

        const data: ApiResponse<Product> = await res.json();

        return data.success ? data.data : null;
    } catch (error) {
        console.error("Error fetching product:", error);
        return null;
    }
}

export default async function ProductDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const product = await getProduct(id);

    if (!product) {
        notFound();
    }

    return (
        <div className="max-w-5xl mx-auto px-4 py-12">
            <Link
                href="/"
                className="inline-block mb-6 text-gray-600 hover:text-gray-900 transition-colors"
            >
                ← Volver a productos
            </Link>

            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                {product.imageUrl ? (
                    <img
                        src={product.imageUrl}
                        alt={product.nombre}
                        className="w-full h-80 object-cover"
                    />
                ) : (
                    <div className="w-full h-80 bg-gray-200 flex items-center justify-center text-gray-500">
                        Sin imagen disponible
                    </div>
                )}

                <div className="p-8">
                    {product.Category && (
                        <span className="inline-block text-sm font-semibold text-gray-600 bg-gray-100 px-3 py-1 rounded-full mb-4">
                            {product.Category.nombre}
                        </span>
                    )}

                    <h1 className="text-3xl font-bold text-gray-900 mb-4">
                        {product.nombre}
                    </h1>

                    <div className="text-3xl font-bold text-gray-800 mb-6">
                        S/ {Number(product.precio).toFixed(2)}
                    </div>

                    <div className="mb-6">
                        <h2 className="text-lg font-semibold text-gray-900 mb-2">
                            Descripción
                        </h2>

                        <p className="text-gray-600 leading-relaxed">
                            {product.descripcion || "Sin descripción disponible"}
                        </p>
                    </div>

                    <div className="border-t border-gray-200 pt-4 text-sm text-gray-500">
                        ID del producto: {product.id}
                    </div>
                </div>
            </div>
        </div>
    );
}