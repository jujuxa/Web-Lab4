<script setup lang="ts">
const query = defineModel<string>({ required: true })
</script>

<template>
  <label for="search">Поиск по названию</label>
  <input id="search" v-model="query" class="field" type="search" />
</template>
