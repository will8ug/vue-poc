<script setup lang="ts">
import { ref } from 'vue'

const isAwesome = ref(true)

function toggle() {
  isAwesome.value = !isAwesome.value
}
</script>

<template>
  <button @click="toggle">Toggle</button>
  <h1 v-if="isAwesome">Vue is awesome!</h1>
  <h1 v-else>Oh no!</h1>
</template>

<style scoped></style>
