<script setup>
import { ref, watch } from 'vue'

const theme = ref(localStorage.getItem('theme') || 'light')

watch(theme, value => {
    document.documentElement.dataset.theme = value
    localStorage.setItem('theme', value)
}, { immediate: true })
</script>

<template>
    <button id="theme" @click="theme = theme === 'dark' ? 'light' : 'dark'">
        {{ theme === 'dark' ? 'Светлая тема' : 'Тёмная тема' }}
    </button>
</template>
