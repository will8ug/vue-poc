<script setup lang="ts">
import { ref } from 'vue'

const text = ref('')
</script>

<template>
  <input v-model="text" placeholder="Enter text here">
  <p>{{ text }}</p>
</template>

<style scoped></style>
