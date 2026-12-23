<script setup>
const query = defineModel()
</script>

<template>
    <label for="search">Поиск по названию</label>
    <input id="search" class="field" type="search" v-model="query">
</template>
