<script setup lang="ts">
import { onMounted } from 'vue'

const emit = defineEmits(['response'])

onMounted(() => {
  emit('response', 'Hello from child')
})
</script>

<template>
  <h2>Child Component</h2>
</template>
