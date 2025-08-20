export const useCustomRouter = async () => {
	// Call Nuxt composables synchronously first
	const router = useRouter();
	const route = useRoute();

	// Use reactive data fetching
	const data = await useFetch("/api/route", {
		key: "route",
		method: "GET",
		headers: {
			"Content-Type": "application/json",
		},
	});

	return {
		data,
		router,
		route,
	};
};
