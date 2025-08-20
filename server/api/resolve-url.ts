// server/api/resolve-url.ts
import { defineEventHandler, getQuery } from "h3";
import { products, categories } from "../mock/db";

export default defineEventHandler(async (event) => {
	console.log("resolve-url");
	const { path } = getQuery(event) as { path: string };

	// 1. Проверяем продукты
	const product = products.find((p) => p.full_path === path);
	console.log("product");
	if (product) {
		return {
			type: "product",
			template: "product",
			data: product,
		};
	}

	// 2. Проверяем категории
	const category = categories.find((c) => c.full_path === path);
	console.log("category");
	if (category) {
		return {
			type: "category",
			template: "category",
			data: category,
		};
	}

	// 3. Если ничего не нашли → 404
	throw createError({ statusCode: 404, statusMessage: "Not Found" });
});
