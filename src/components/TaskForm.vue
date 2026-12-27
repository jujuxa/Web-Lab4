<script setup>
import { ref } from 'vue'

const emit = defineEmits(['save'])
const modal = ref(null)
const title = ref('')
const editing = ref(false)

function open(task) {
    editing.value = Boolean(task)
    title.value = task ? task.title : ''
    modal.value.showModal()
}

function save() {
    modal.value.close()
    emit('save', title.value.trim())
}

defineExpose({ open })
</script>

<template>
    <dialog ref="modal" aria-labelledby="heading">
        <form @submit.prevent="save">
            <h2 id="heading">{{ editing ? 'Изменить задачу' : 'Новая задача' }}</h2>
            <label for="name">Название задачи</label>
            <input id="name" class="field" v-model="title" required pattern=".*\S.*" autofocus>
            <div class="row">
                <button type="submit">Сохранить</button>
                <button type="button" @click="modal.close()">Отмена</button>
            </div>
        </form>
    </dialog>
</template>
