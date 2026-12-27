<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'

const user = useUserStore()
const router = useRouter()
const email = ref('')
const password = ref('')
const repeat = ref('')
const error = ref('')

function submit() {
  const address = email.value.trim().toLowerCase()
  if (password.value !== repeat.value) error.value = 'Пароли не совпадают'
  else if (!user.register(address, password.value))
    error.value = 'Этот email уже зарегистрирован'
  else router.push('/login')
}
</script>

<template>
  <h1>Регистрация</h1>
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
      autocomplete="new-password"
      required
    />
    <label for="repeat">Повторите пароль</label>
    <input
      id="repeat"
      v-model="repeat"
      type="password"
      class="field"
      autocomplete="new-password"
      required
    />
    <p v-if="error" role="alert">{{ error }}</p>
    <button type="submit">Зарегистрироваться</button>
  </form>
</template>
