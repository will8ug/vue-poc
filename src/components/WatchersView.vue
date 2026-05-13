<script setup lang="ts">
import { ref, watch } from 'vue'

const todoId = ref(1)
const todoData = ref<{ id: number; title: string } | null>(null)

async function fetchTodoData() {
  todoData.value = null
  todoData.value = await fetch(`https://jsonplaceholder.typicode.com/todos/${todoId.value}`).then(
    (res) => res.json(),
  )
}

fetchTodoData()

watch(todoId, fetchTodoData)
</script>

<template>
  <p>Todo ID: {{ todoId }}</p>
  <button type="button" @click="todoId++" :disabled="!todoData">Fetch Next Todo</button>

  <p v-if="!todoData">Loading...</p>
  <pre v-else>{{ todoData }}</pre>
</template>
