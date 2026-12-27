<script setup lang="ts">
import { selectTasks, views, type View } from '../domain/tasks'
import type { Task, TaskInput } from '../types'
import { computed, nextTick, ref, watch } from 'vue'
import TaskForm from '../components/TaskForm.vue'
import SearchBar from '../components/SearchBar.vue'
import TaskItem from '../components/TaskItem.vue'
import { useTodoStore } from '../stores/todo'

const todo = useTodoStore()
const query = ref('')
const addButton = ref<HTMLButtonElement | null>(null)

todo.load()
const view = ref<View>('Все')
const tag = ref('')
const today = ref(false)
const week = ref(false)
const tags = computed(() => [
  ...new Set(todo.tasks.flatMap((task) => task.tags))
])

watch(tags, (values) => {
  if (!values.includes(tag.value)) tag.value = ''
})

const visible = computed(() =>
  selectTasks(
    todo.tasks,
    view.value,
    new Date(),
    query.value,
    tag.value,
    view.value === 'На сегодня' ? today.value : week.value
  )
)

function toggle(task: Task, index: number) {
  todo.toggle(task)
  if (!visible.value.some((item) => item.id === task.id)) focusNext(index)
}

function remove(task: Task, index: number) {
  todo.remove(task)
  focusNext(index)
}

async function focusNext(index: number) {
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

async function save(data: TaskInput) {
  todo.save(editing, data)
  await nextTick()
  if (editing && !visible.value.some((item) => item.id === editing?.id))
    addButton.value?.focus()
}
</script>

<template>
  <h1>Список задач</h1>
  <div class="row">
    <button
      v-for="name in views"
      :key="name"
      :aria-pressed="view === name"
      @click="view = name"
    >
      {{ name }}
    </button>
  </div>
  <h2>{{ view }}</h2>
  <template v-if="view === 'Поиск'">
    <SearchBar v-model="query" />
    <label for="tag">Метка</label>
    <select id="tag" v-model="tag" class="field">
      <option value="">Все метки</option>
      <option v-for="name in tags" :key="name">{{ name }}</option>
    </select>
  </template>
  <p v-if="view === 'На сегодня'">
    <label
      ><input id="today" v-model="today" type="checkbox" /> Показать
      выполненные</label
    >
  </p>
  <p v-if="view === 'Грядущие'">
    <label
      ><input id="week" v-model="week" type="checkbox" /> Показать
      выполненные</label
    >
  </p>
  <button id="add" ref="addButton" @click="openForm(null)">
    Добавить задачу
  </button>

  <p v-if="!visible.length">
    {{ view === 'Поиск' ? 'Ничего не найдено' : 'Список пуст' }}
  </p>
  <ul v-else class="list">
    <TaskItem
      v-for="(task, index) in visible"
      :key="task.id"
      :task="task"
      @edit="openForm(task)"
      @toggle="toggle(task, index)"
      @remove="remove(task, index)"
    />
  </ul>
  <TaskForm ref="form" @save="save" />
</template>
