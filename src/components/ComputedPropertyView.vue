<script setup lang="ts">
import { computed, ref } from 'vue'

interface TodoItem {
  id: number
  text: string
  done: boolean
}

let nextId = 0
const newTodo = ref('')
const hideCompleted = ref(false)

const todos = ref<TodoItem[]>([
  { id: nextId++, text: 'Learn HTML', done: false },
  { id: nextId++, text: 'Learn JavaScript', done: false },
  { id: nextId++, text: 'Learn Vue.js', done: false },
])

const filteredTodos = computed(() => {
  return hideCompleted.value ? todos.value.filter((item) => !item.done) : todos.value
})

function addTodo(): void {
  todos.value.push({ id: nextId++, text: newTodo.value, done: false })
  newTodo.value = ''
}

function removeTodo(todo: TodoItem): void {
  todos.value = todos.value.filter((item) => item.id !== todo.id)
}
</script>

<template>
  <form @submit.prevent="addTodo">
    <input v-model="newTodo" type="text" required placeholder="new todo" />
    <button type="submit">Add Todo</button>
  </form>

  <ul>
    <li v-for="todo in filteredTodos" :key="todo.id">
      <input type="checkbox" v-model="todo.done" />
      <span :class="{ done: todo.done }">{{ todo.text }}</span>
      <button type="button" @click="removeTodo(todo)">X</button>
    </li>
  </ul>
  <button type="button" @click="hideCompleted = !hideCompleted">
    {{ hideCompleted ? 'Show All' : 'Hide Completed' }}
  </button>
</template>

<style scoped>
.done {
  text-decoration: line-through;
}
</style>
