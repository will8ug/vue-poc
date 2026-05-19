<script setup lang="ts">
const greeting = defineProps({
  msg: String
})
</script>

<template>
  <h2>{{ msg || 'A Child Component!'}}</h2>
  <p>Accessed from a const object: {{ greeting.msg }}</p>
</template>
