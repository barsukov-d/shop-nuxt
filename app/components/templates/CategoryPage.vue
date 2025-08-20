<template>
	<div>
		<h1>{{ name }}</h1>
		<ul>
			<li v-for="p in products" :key="p.id">
				<NuxtLink :to="p.full_path">{{ p.name }}</NuxtLink>
			</li>
		</ul>

		<NuxtLink to="/about">About</NuxtLink>
	</div>
</template>

<script setup lang="ts">
import type { Product } from "~/types";

defineProps({
	id: Number,
	name: String,
	products: Array<Product>,
});
</script>
