<script setup lang="ts">
import type { Task } from '../types'
import { computed, nextTick, ref } from 'vue'
import TaskForm from '../components/TaskForm.vue'
import SearchBar from '../components/SearchBar.vue'
import TaskItem from '../components/TaskItem.vue'
import { useTodoStore } from '../stores/todo'

const todo = useTodoStore()
const query = ref('')
const addButton = ref<HTMLButtonElement | null>(null)

const visible = computed(() =>
  todo.tasks
    .filter((task) =>
      task.title.toLowerCase().includes(query.value.toLowerCase())
    )
    .sort((a, b) => Number(a.done) - Number(b.done))
)

async function remove(task: Task, index: number) {
  todo.remove(task)
  await nextTick()
  const next = visible.value[index] || visible.value[index - 1]
  if (next) document.getElementById('task-' + next.id)?.focus()
  else addButton.value?.focus()
}

const form = ref<InstanceType<typeof TaskForm> | null>(null)
let editing: Task | null = null

function openForm(task: Task | null) {
  editing = task
  form.value?.open(task)
}

async function save(title: string) {
  if (editing) todo.edit(editing, title)
  else todo.add(title)

  await nextTick()
  if (editing && !visible.value.includes(editing)) addButton.value?.focus()
}
</script>

<template>
  <h1>Список задач</h1>
  <SearchBar v-model="query" />
  <button id="add" ref="addButton" @click="openForm(null)">
    Добавить задачу
  </button>

  <p v-if="!visible.length">
    {{ query ? 'Ничего не найдено' : 'Список пуст' }}
  </p>
  <ul v-else class="list">
    <TaskItem
      v-for="(task, index) in visible"
      :key="task.id"
      :task="task"
      @edit="openForm(task)"
      @toggle="todo.toggle(task)"
      @remove="remove(task, index)"
    />
  </ul>
  <TaskForm ref="form" @save="save" />
</template>
