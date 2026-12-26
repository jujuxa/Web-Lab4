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
    <div class="task__title">
      <label :for="'task-' + task.id" :data-done="task.done">
        {{ task.title }}
      </label>
      <div>
        <span :data-priority="task.priority"
          >Приоритет {{ task.priority }}</span
        >
      </div>
      <div v-if="task.startDate">
        Начало {{ task.startDate.replace('T', ' ') }}
      </div>
      <div v-if="task.dueDate">
        Дедлайн {{ task.dueDate.replace('T', ' ') }}
      </div>
      <div v-if="task.tags.length">{{ task.tags.join(', ') }}</div>
    </div>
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
