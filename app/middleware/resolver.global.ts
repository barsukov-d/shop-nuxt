import ProductPage from "~/components/templates/ProductPage.vue";
import CategoryPage from "~/components/templates/CategoryPage.vue";

export default defineNuxtRouteMiddleware(async (to, from) => {
	console.log("Middleware", to);
	const router = useRouter();

	if (to.name === "resolver") {
		console.log("unnoun page");
		// Запрашиваем API
		const { data, error } = await useFetch("/api/resolve-url", {
			query: { path: to.fullPath },
		});

		if (error.value) {
			throw createError({ statusCode: 404, statusMessage: "Not Found" });
		}

		router.addRoute({
			name: to.path.replace("/", "_"),
			path: to.path,
			strict: true,
			component:
				data.value!.template === "product" ? ProductPage : CategoryPage,
			props: data.value!.data,
		});

		return to.fullPath;
	}

	// if (data.value) {
	// 	const { type, id } = data.value;
	// 	if (type === "product") {
	// 		return navigateTo(`/products/${id}`);
	// 	} else if (type === "category") {
	// 		return navigateTo(`/categories/${id}`);
	// 	}
	// }

	return true;
});
