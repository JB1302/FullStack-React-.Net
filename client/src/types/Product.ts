export type Product = {
	id: string;
	name: string;
	brand: string;
	price: number;
	stock: number;
	category: "GPU" | "CPU" | "RAM" | "SSD" | "PSU";
	imageUrl?: string;
};
