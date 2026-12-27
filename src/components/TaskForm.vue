<script setup lang="ts">
import { validate } from '../domain/tasks'
import type { Task, TaskInput } from '../types'
import { ref } from 'vue'

const emit = defineEmits<{ save: [data: TaskInput] }>()
const modal = ref<HTMLDialogElement | null>(null)
const title = ref('')
const start = ref('')
const due = ref('')
const priority = ref(0)
const tags = ref('')
const error = ref('')
const editing = ref(false)

function open(task: Task | null) {
  editing.value = Boolean(task)
  title.value = task ? task.title : ''
  start.value = task?.startDate ?? ''
  due.value = task?.dueDate ?? ''
  priority.value = task?.priority ?? 0
  tags.value = task?.tags.join(', ') ?? ''
  error.value = ''
  modal.value?.showModal()
}

function save() {
  const data = {
    title: title.value,
    startDate: start.value || undefined,
    dueDate: due.value || undefined,
    priority: priority.value,
    tags: tags.value
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean)
  }
  error.value = validate(data)
  if (error.value) return
  modal.value?.close()
  emit('save', data)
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
      <label for="start">Начало</label>
      <input id="start" v-model="start" type="datetime-local" class="field" />
      <label for="due">Дедлайн</label>
      <input id="due" v-model="due" type="datetime-local" class="field" />
      <label for="priority">Приоритет</label>
      <select id="priority" v-model="priority" class="field">
        <option v-for="level in [0, 1, 2, 3]" :key="level" :value="level">
          {{ level }}
        </option>
      </select>
      <label for="tags">Метки через запятую</label>
      <input id="tags" v-model="tags" class="field" />
      <p v-if="error" role="alert">{{ error }}</p>
      <div class="row">
        <button type="submit">Сохранить</button>
        <button type="button" @click="modal?.close()">Отмена</button>
      </div>
    </form>
  </dialog>
</template>
