<script setup lang="ts">
import type { Task } from '../types'
import { ref } from 'vue'

const emit = defineEmits<{ save: [title: string] }>()
const modal = ref<HTMLDialogElement | null>(null)
const title = ref('')
const editing = ref(false)

function open(task: Task | null) {
  editing.value = Boolean(task)
  title.value = task ? task.title : ''
  modal.value?.showModal()
}

function save() {
  modal.value?.close()
  emit('save', title.value.trim())
}

defineExpose({ open })
</script>

<template>
  <dialog ref="modal" aria-labelledby="heading">
    <form @submit.prevent="save">
      <h2 id="heading">{{ editing ? 'Изменить задачу' : 'Новая задача' }}</h2>
      <label for="name">Название задачи</label>
      <input
        id="name"
        v-model="title"
        class="field"
        required
        pattern=".*\S.*"
        autofocus
      />
      <div class="row">
        <button type="submit">Сохранить</button>
        <button type="button" @click="modal?.close()">Отмена</button>
      </div>
    </form>
  </dialog>
</template>
