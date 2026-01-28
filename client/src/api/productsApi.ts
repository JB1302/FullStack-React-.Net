import type { Product } from "../types/Product";

const API_URL = "https://localhost:7245";

export async function getProducts(): Promise<Product[]> {
	const res = await fetch(`${API_URL}/api/Products`);
	if (!res.ok) throw new Error(`HTTP ${res.status}`);
	return res.json();
}

export async function getProductById(id: string): Promise<Product> {
	const res = await fetch(`${API_URL}/api/Products/${id}`);
	if (!res.ok) throw new Error(`HTTP ${res.status}`);
	return res.json();
}
