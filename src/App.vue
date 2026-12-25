<script setup>
import { useRouter } from 'vue-router'
import { useUserStore } from './stores/user'
import ThemeToggle from './components/ThemeToggle.vue'

const user = useUserStore()
const router = useRouter()

function logout() {
    user.logout()
    router.push('/login')
}
</script>

<template>
    <main class="todo">
        <nav class="row">
            <template v-if="user.current">
                <RouterLink to="/tasks">Задачи</RouterLink>
                <button @click="logout">Выйти</button>
            </template>
            <template v-else>
                <RouterLink to="/login">Вход</RouterLink>
                <RouterLink to="/register">Регистрация</RouterLink>
            </template>
            <RouterLink to="/about">О приложении</RouterLink>
            <ThemeToggle />
        </nav>
        <RouterView />
    </main>
</template>
