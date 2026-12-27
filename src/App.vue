<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import TaskForm from './components/TaskForm.vue'
import SearchBar from './components/SearchBar.vue'
import TaskItem from './components/TaskItem.vue'
import ThemeToggle from './components/ThemeToggle.vue'

function loadTasks() {
    try {
        const saved = JSON.parse(localStorage.getItem('tasks') || '[]')
        if (!Array.isArray(saved)) return []
        return saved.filter(task =>
            task && task.id != null && typeof task.title === 'string' && typeof task.done === 'boolean'
        )
    } catch {
        return []
    }
}

const tasks = ref(loadTasks())
const query = ref('')
const addButton = ref(null)

const visible = computed(() => tasks.value
    .filter(task => task.title.toLowerCase().includes(query.value.toLowerCase()))
    .sort((a, b) => Number(a.done) - Number(b.done))
)

watch(tasks, value => {
    localStorage.setItem('tasks', JSON.stringify(value))
}, { deep: true })

async function remove(task, index) {
    tasks.value = tasks.value.filter(item => item.id !== task.id)
    await nextTick()
    const next = visible.value[index] || visible.value[index - 1]
    if (next) document.getElementById('task-' + next.id).focus()
    else addButton.value.focus()
}

const form = ref(null)
let editing = null

function openForm(task) {
    editing = task
    form.value.open(task)
}

async function save(title) {
    if (editing) editing.title = title
    else tasks.value.push({ id: Date.now(), title, done: false })

    await nextTick()
    if (editing && !visible.value.includes(editing)) addButton.value.focus()
}
</script>

<template>
    <main class="todo">
        <header class="row">
            <h1>Список задач</h1>
            <ThemeToggle />
        </header>
        <SearchBar v-model="query" />
        <button id="add" ref="addButton" @click="openForm(null)">Добавить задачу</button>

        <p v-if="!visible.length">{{ query ? 'Ничего не найдено' : 'Список пуст' }}</p>
        <ul v-else class="list">
            <TaskItem v-for="(task, index) in visible" :key="task.id" :task="task"
                      @edit="openForm(task)" @toggle="task.done = !task.done" @remove="remove(task, index)" />
        </ul>
        <TaskForm ref="form" @save="save" />
    </main>
</template>
