export async function fetchProducts(): Promise<Product[]> {
	const res = await fetch("https://api.escuelajs.co/api/v1/products");

	if (!res.ok) {
		throw new Error("Failed to fetch products");
	}

	return res.json();
}

export interface Product {
	id: number;
	title: string;
	slug?: string;
	price: number;
	description: string;
	category: {
		id: number;
		name: string;
		image: string;
		slug: string;
	};
	images: string[];
}
