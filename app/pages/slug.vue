<script setup>
import ProductPage from "~/components/templates/ProductPage.vue";
import CategoryPage from "~/components/templates/CategoryPage.vue";

const route = useRoute();
const fullPath = "/" + (route.params.slug || []).join("/");

console.log(fullPath, "fullPath");

// Запрашиваем API
const { data, error } = await useFetch("/api/resolve-url", {
	query: { path: fullPath },
});

if (error.value) {
	throw createError({ statusCode: 404, statusMessage: "Not found" });
}
</script>

<template>
	<div>
		<component
			:is="data.template === 'product' ? ProductPage : CategoryPage"
			v-bind="data.data"
		/>
	</div>
</template>
