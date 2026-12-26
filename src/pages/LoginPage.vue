<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'

const user = useUserStore()
const router = useRouter()
const email = ref('')
const password = ref('')
const error = ref('')

function submit() {
  const address = email.value.trim().toLowerCase()
  if (user.login(address, password.value)) router.push('/tasks')
  else error.value = 'Неверный email или пароль'
}
</script>

<template>
  <h1>Вход</h1>
  <form @submit.prevent="submit">
    <label for="email">Email</label>
    <input
      id="email"
      v-model="email"
      type="email"
      class="field"
      autocomplete="username"
      required
    />
    <label for="password">Пароль</label>
    <input
      id="password"
      v-model="password"
      type="password"
      class="field"
      autocomplete="current-password"
      required
    />
    <p v-if="error" role="alert">{{ error }}</p>
    <button type="submit">Войти</button>
  </form>
</template>
