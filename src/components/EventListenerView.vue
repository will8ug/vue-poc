<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)

function decrement() {
  count.value--
}
</script>

<template>
  <button v-on:click="decrement">Count is: {{ count }}</button>
</template>

<style scoped></style>
