<script setup lang="ts">
defineProps<{
	id: number;
	name: string;
	description: string;
	price: number;
}>();
</script>

<template>
	<div>
		<h1>{{ name }}</h1>
		<p>{{ description }}</p>
		<strong>{{ price }} $</strong>

		<NuxtLink to="/about">About</NuxtLink>

		<NuxtLink to="/electronics/phones">Category</NuxtLink>
	</div>
</template>
