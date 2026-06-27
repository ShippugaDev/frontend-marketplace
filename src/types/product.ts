export interface Product {
    id: number;
    nombre: string;
    precio: number;
    descripcion?: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}export interface Category {
    id: number;
    nombre: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface Product {
    id: number;
    nombre: string;
    precio: number;
    descripcion?: string;
    imageUrl?: string;
    CategoryId?: number;
    Category?: Category;
    createdAt?: string;
    updatedAt?: string;
}

export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}