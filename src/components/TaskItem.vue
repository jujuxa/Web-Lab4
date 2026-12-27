<script setup lang="ts">
import type { Task } from '../types'
defineProps<{ task: Task }>()
defineEmits<{ toggle: []; edit: []; remove: [] }>()
</script>

<template>
  <li class="task">
    <input
      :id="'task-' + task.id"
      type="checkbox"
      :checked="task.done"
      @change="$emit('toggle')"
    />
    <label class="task__title" :for="'task-' + task.id" :data-done="task.done">
      {{ task.title }}
    </label>
    <button
      :aria-label="'Изменить задачу ' + task.title"
      @click="$emit('edit')"
    >
      Изменить
    </button>
    <button
      :aria-label="'Удалить задачу ' + task.title"
      @click="$emit('remove')"
    >
      Удалить
    </button>
  </li>
</template>
