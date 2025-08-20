<template>
	<div>
		<h1>{{ name }}</h1>
		<p>{{ description }}</p>
		<strong>{{ price }} $</strong>

		<NuxtLink to="/about">About</NuxtLink>
	</div>
</template>

<script setup lang="ts">
defineProps({
	id: Number,
	name: String,
	description: String,
	price: Number,
});
</script>
