export type Product = {
	id: number;
	name: string;
	description: string;
	price: number;
	full_path: string;
};

export type Categories = {
	id: number;
	name: string;
	full_path: string;
	products: Product[];
};
