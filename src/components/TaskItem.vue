<script setup>
defineProps({ task: Object })
defineEmits(['toggle', 'edit', 'remove'])
</script>

<template>
    <li class="task">
        <input type="checkbox" :id="'task-' + task.id" :checked="task.done" @change="$emit('toggle')">
        <label class="task__title" :for="'task-' + task.id" :data-done="task.done">
            {{ task.title }}
        </label>
        <button :aria-label="'Изменить задачу ' + task.title" @click="$emit('edit')">
            Изменить
        </button>
        <button :aria-label="'Удалить задачу ' + task.title" @click="$emit('remove')">
            Удалить
        </button>
    </li>
</template>
