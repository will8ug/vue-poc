<script setup lang="ts">
import { ref } from 'vue'

interface TodoItem {
  id: number
  text: string
}

let nextId = 0
const newTodo = ref('')
const todos = ref<TodoItem[]>([
  { id: nextId++, text: 'Learn HTML' },
  { id: nextId++, text: 'Learn JavaScript' },
  { id: nextId++, text: 'Learn Vue.js' },
])

function addTodo(): void {
  todos.value.push({ id: nextId++, text: newTodo.value })
  newTodo.value = ''
}

function removeTodo(todo: TodoItem): void {
  todos.value = todos.value.filter((item) => item.id !== todo.id)
}
</script>

<template>
  <form @submit.prevent="addTodo">
    <input v-model="newTodo" required placeholder="new todo" />
    <button type="submit">Add Todo</button>
  </form>

  <ul>
    <li v-for="todo in todos" :key="todo.id">
      {{ todo.text }}
      <button type="button" @click="removeTodo(todo)">X</button>
    </li>
  </ul>
</template>

<style scoped></style>
