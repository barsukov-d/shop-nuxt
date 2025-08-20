// server/mocks/db.ts
export const products = [
	{
		id: 1,
		name: "iPhone 16 Pro",
		description: "Новый iPhone с A18 чипом",
		price: 1499,
		full_path: "/electronics/phones/iphone-16-pro",
	},
	{
		id: 2,
		name: "Samsung Galaxy S25",
		description: "Флагман Samsung 2025 года",
		price: 1299,
		full_path: "/electronics/phones/galaxy-s25",
	},
];

export const categories = [
	{
		id: 10,
		name: "Смартфоны",
		full_path: "/electronics/phones",
		products: [products[0], products[1]],
	},
];
